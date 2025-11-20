"use client";

import { useEffect, useMemo, useState } from "react";
import countriesJSON from "./countries.enriched.mjs";
import { AsYouType } from "libphonenumber-js";

export default function PhoneInput({ onChange, init = "CH" }) {
  const countries = useMemo(() => {
    const keys = Object.keys(countriesJSON);
    const length = keys.length;
    const array = new Array(length);
    for (let i = 0; i < length; i++) {
      const iso = keys[i];
      const v = countriesJSON[iso];
      array[i] = {
        iso,
        primary: v.primary,
        secondary: v.secondary,
        flag: v.flag,
        index: v.index,
      };
    }
    return array;
  }, []);

  const [query, setQuery] = useState("");
  const [value, setValue] = useState("");
  const [country, setCountry] = useState(init);
  const [menuOpen, setMenuOpen] = useState(false);

  const current = countriesJSON[country];

  const normalizeQuery = (str) => {
    return str.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().trim();
  };

  const filteredList = useMemo(() => {
    const q = normalizeQuery(query);
    if (!q) return countries;
    const length = countries.length;
    const array = [];
    for (let i = 0; i < length; i++) {
      const c = countries[i];
      c.index.startsWith(q) && array.push(c);
    }
    return array;
  }, [countries, query]);

  const formatNumber = (iso, v) => {
    const asYouType = new AsYouType(iso);
    const formatted = asYouType.input(v);
    const number = asYouType.getNumber();
    const isValid = number ? number.isValid() : false;
    const e164 = isValid ? number.number : null;

    return { formatted, e164, valid: isValid };
  };

  const emit = (e164, valid) => onChange({ e164, valid });

  useEffect(() => {
    const prefill = current.secondary;
    const { formatted, e164, valid } = formatNumber(country, prefill);
    setValue(formatted);
    emit(e164, valid);
  }, [country, current]);

  const onInputChange = (e) => {
    const raw = e.currentTarget.value;
    const { formatted, e164, valid } = formatNumber(country, raw);
    setValue(formatted);
    emit(e164, valid);
  };

  const onCountryChange = (iso) => {
    setCountry(iso);
    setMenuOpen(false);
  };

  const SearchIcon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="14"
      height="14"
      fill="#ffffff"
      className="bi bi-search"
      viewBox="0 0 16 16"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0" />
    </svg>
  );

  return (
    <>
      <div className="flex flex-row gap-1">
        <button
          type="button"
          aria-haspopup="listbox"
          aria-expanded={menuOpen ? "true" : "false"}
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Choisir un pays"
          className="cursor-pointer w-auto"
        >
          {current ? (
            <>
              <i
                className={"rounded-xs fi fi-" + current.flag}
                aria-hidden="true"
              />{" "}
              {current.iso}
            </>
          ) : (
            "Choisir un pays"
          )}
        </button>

        {menuOpen && (
          <ul
            role="listbox"
            aria-label="Liste des pays"
            className="absolute z-10 flex flex-col gap-2 max-h-[155px] md:max-h-[174px] md:min-w-[488px] w-[474px] overflow-y-auto bg-black/75 border border-white/15 backdrop-blur-md rounded-2xl py-2 px-4 text-xs -translate-x-3 -translate-y-42 md:-translate-y-43 text-white"
          >
            <li role="none">
              <div className="relative w-full">
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.currentTarget.value || "")}
                  placeholder="Rechercher un pays"
                  aria-label="Rechercher un pays"
                  className="w-full pl-8 font-medium"
                />
                <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-2">
                  {SearchIcon}
                </span>
              </div>
            </li>
            {filteredList.map((c) => (
              <li key={c.iso} role="option" aria-selected={c.iso === country}>
                <button
                  className="cursor-pointer w-full text-left"
                  type="button"
                  onClick={() => onCountryChange(c.iso)}
                >
                  <i
                    className={"rounded-xs fi fi-" + c.flag}
                    aria-hidden="true"
                  />{" "}
                  {c.primary} ({c.iso}) {c.secondary}
                </button>
              </li>
            ))}
          </ul>
        )}
        <label htmlFor="tel" />
        <input
          id="tel"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          aria-autocomplete="tel"
          aria-label="Numéro de téléphone"
          value={value}
          onChange={onInputChange}
        />
      </div>
    </>
  );
}
