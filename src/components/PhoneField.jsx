import { useEffect, useRef, useState } from 'react'
import { countries } from '../data/countries.js'
import { dialCodeOf } from '../lib/phoneRules.js'
import { Check, ChevronDown } from './icons.jsx'

/**
 * The phone input: a flag and dial code sitting inside the field itself.
 *
 * The picker is a custom listbox, not a native <select>: a native option list
 * renders text only, so the flags the client wants in the dropdown could never
 * appear there. The listbox keeps the same affordances the invisible select
 * used to provide for free - arrow keys, Home/End, Enter to pick, Escape to
 * back out - and hands the accessible name to assistive technology through the
 * trigger button and the combobox pattern on the search input.
 *
 * Only the national number goes in the visible box. The dial code lives in the
 * prefix, so the value that gets posted is assembled in the form at submit
 * time, never here.
 *
 * The flags are served from this site's own /flags directory. It is
 * deliberately not a flag CDN: the privacy policy says this site makes no
 * third party requests, and a flag image is not worth breaking that for.
 */
export default function PhoneField({
  id,
  name,
  iso,
  onIsoChange,
  value,
  onChange,
  onBlur,
  invalid,
  describedBy,
  placeholder,
}) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)

  const rootRef = useRef(null)
  const triggerRef = useRef(null)
  const listRef = useRef(null)

  const listId = `${id}-country-list`
  const current = countries.find(([code]) => code === iso)

  const q = query.trim().toLowerCase()
  const list = q
    ? countries.filter(
        ([code, label, dial]) =>
          label.toLowerCase().includes(q) ||
          code.toLowerCase().includes(q) ||
          String(dial).includes(q),
      )
    : countries

  const close = () => {
    setOpen(false)
    setQuery('')
  }

  // Close on a press anywhere outside the control, so the menu cannot linger
  // over the rest of the form while the visitor moves on.
  useEffect(() => {
    if (!open) return
    const onDown = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) close()
    }
    document.addEventListener('mousedown', onDown)
    return () => document.removeEventListener('mousedown', onDown)
  }, [open])

  // Keep the highlighted row in view as the keyboard walks the list.
  useEffect(() => {
    if (!open) return
    listRef.current
      ?.querySelector('[data-active="true"]')
      ?.scrollIntoView({ block: 'nearest' })
  }, [open, active, query])

  const openMenu = () => {
    setOpen(true)
    setQuery('')
    // Highlight the currently selected country, so Enter immediately confirms
    // it rather than picking whichever row happens to sit at the top.
    setActive(Math.max(0, countries.findIndex(([code]) => code === iso)))
  }

  const select = (code) => {
    onIsoChange(code)
    close()
    // Focus back on the trigger, where the keyboard journey started, rather
    // than leaving focus on a menu that no longer exists.
    triggerRef.current?.focus()
  }

  // Arrow keys / Home / End move the highlight, Enter picks it, Escape backs
  // out, Tab closes and lets focus move on. Enter is always prevented, even
  // with an empty result list, so a search keystroke can never submit the form.
  const onKeyDown = (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActive((a) => Math.min(a + 1, list.length - 1))
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActive((a) => Math.max(a - 1, 0))
    } else if (event.key === 'Home') {
      event.preventDefault()
      setActive(0)
    } else if (event.key === 'End') {
      event.preventDefault()
      setActive(Math.max(0, list.length - 1))
    } else if (event.key === 'Enter') {
      event.preventDefault()
      if (list[active]) select(list[active][0])
    } else if (event.key === 'Escape') {
      event.preventDefault()
      close()
      triggerRef.current?.focus()
    } else if (event.key === 'Tab') {
      close()
    }
  }

  const activeOptionId = list[active] ? `${listId}-opt-${list[active][0]}` : undefined

  return (
    <div className={`phone${invalid ? ' is-invalid' : ''}`} ref={rootRef}>
      <button
        type="button"
        className="phone__trigger"
        ref={triggerRef}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={`Country dialling code, currently ${current ? current[1] : 'Australia'}`}
        onClick={() => (open ? close() : openMenu())}
      >
        <img
          className="phone__flag"
          src={`/flags/${iso.toLowerCase()}.svg`}
          alt=""
          width="22"
          height="16"
          decoding="async"
        />
        <span className="phone__dial">+{dialCodeOf(iso)}</span>
        <ChevronDown size={15} className="phone__caret" />
      </button>

      <input
        id={id}
        name={name}
        type="tel"
        inputMode="tel"
        autoComplete="tel-national"
        required
        maxLength={24}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        className="phone__input"
      />

      {open ? (
        <div className="phone__menu">
          <div className="phone__search">
            <input
              type="text"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value)
                setActive(0)
              }}
              onKeyDown={onKeyDown}
              placeholder="Search countries"
              role="combobox"
              aria-expanded="true"
              aria-controls={listId}
              aria-activedescendant={activeOptionId}
              aria-autocomplete="list"
              aria-label="Search countries"
              autoFocus
            />
          </div>
          <ul className="phone__list" role="listbox" id={listId} aria-label="Country" ref={listRef}>
            {list.length ? (
              list.map(([code, label, dial], i) => {
                const selected = code === iso
                return (
                  <li
                    key={code}
                    id={`${listId}-opt-${code}`}
                    role="option"
                    aria-selected={selected}
                    data-active={i === active}
                    className={`phone__option${selected ? ' is-selected' : ''}`}
                    onMouseDown={(event) => {
                      // Before the search input blurs, so its value survives
                      // long enough not to matter either way.
                      event.preventDefault()
                      select(code)
                    }}
                    onMouseEnter={() => setActive(i)}
                  >
                    <img
                      src={`/flags/${code.toLowerCase()}.svg`}
                      alt=""
                      width="22"
                      height="16"
                      decoding="async"
                    />
                    <span className="phone__option-label">{label}</span>
                    <span className="phone__option-dial">+{dial}</span>
                    {selected ? <Check size={14} className="phone__option-check" /> : null}
                  </li>
                )
              })
            ) : (
              <li className="phone__empty">No countries found</li>
            )}
          </ul>
        </div>
      ) : null}
    </div>
  )
}
