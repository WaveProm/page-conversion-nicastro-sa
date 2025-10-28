"use client";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { defaultSchema } from "./config.schema";
import PhoneInput from "../PhoneInput/PhoneInput";
import { useEffect, useRef } from "react";

export default function Form({ schema = defaultSchema }) {
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
    setValue,
    getValues,
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      text: "",
    },
  });

  const onSubmit = (data) => {
    console.log("=== SUBMIT DATA ===");
    console.log(data);
    reset();
  };

  // Auto-grow 1 → 3 lignes
  const textRef = useRef(null);
  const autoGrow = () => {
    const el = textRef.current;
    if (!el) return;
    el.style.height = "auto";
    const lh = parseFloat(getComputedStyle(el).lineHeight) || 20;
    const max = lh * 3; // max 3 lignes
    const h = Math.min(el.scrollHeight, max);
    el.style.height = h + "px";
    el.style.overflowY = el.scrollHeight > max ? "auto" : "hidden";
  };

  useEffect(() => {
    // initial: ajuste si defaultValues.text non vide
    autoGrow();
  }, []);

  return (
    <div
      className="
        w-full md:w-fit bg-black
        border border-white/20 rounded-2xl
        max-w-[540px]
        group
      "
    >
      <p className="text-white font-medium text-md md:text-xl py-2.5 px-4">
        Je veux mon <span className="text-green-500">devis offert.</span>
      </p>

      <form
        className="
          flex flex-col
          [&_input]:bg-transparent
          [&_input]:text-sm
          [&_input]:caret-white
          [&_label]:text-sm
          [&_input]:py-1.5
          [&_input]:w-full
        "
        onSubmit={handleSubmit(onSubmit)}
      >
        <div className="w-auto mx-1 max-w-[540px] md:w-[480px] py-2 px-2 md:mx-1 my-1 rounded-2xl border-t border-white/15">
          <div className="border-b border-white/10">
            <label htmlFor="name" />
            <input
              type="text"
              id="name"
              placeholder="Prénom"
              autoComplete="given-name"
              autoCapitalize="words"
              autoCorrect="off"
              spellCheck={false}
              inputMode="text"
              enterKeyHint="next"
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "name-error" : undefined}
              {...register("name")}
              className="bg-transparent text-sm w-full py-1.5"
            />
          </div>
          {errors.name && (
            <small id="name-error" className="text-xs text-red-500">
              {errors.name.message}
            </small>
          )}

          <div className="border-b border-white/10">
            <label htmlFor="email" />
            <input
              type="email"
              id="email"
              placeholder="Email principal"
              autoComplete="email"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              inputMode="email"
              aria-invalid={!!errors.email}
              {...register("email")}
              className="bg-transparent text-sm w-full py-1.5"
            />
          </div>
          {errors.email && (
            <small className="text-xs text-red-500">
              {errors.email.message}
            </small>
          )}
          <div className="border-b border-white/10">
            <label htmlFor="text" />
            <textarea
              id="text"
              rows={1}
              placeholder="Décrivez votre besoin (optionnel)"
              autoCapitalize="sentences"
              autoCorrect="on"
              spellCheck={true}
              inputMode="text"
              aria-invalid={!!errors.text}
              {...register("text", {
                onChange: autoGrow,
              })}
              ref={(el) => {
                register("text").ref(el);
                textRef.current = el;
              }}
              className="
                bg-transparent text-sm w-full py-1.5
                resize-none leading-5
              "
              style={{
                maxHeight: "calc(3 * 1.25rem)",
                overflowY: "hidden",
              }}
              onInput={autoGrow}
            />
          </div>
          {errors.text && (
            <small className="text-xs text-red-500">
              {errors.text.message}
            </small>
          )}

          <PhoneInput
            onChange={({ e164 }) =>
              setValue("phone", e164, {
                shouldValidate: true,
                shouldDirty: true,
              })
            }
          />
          <input type="hidden" aria-hidden="true" {...register("phone")} />
        </div>

        <button
          className="
              text-black text-sm font-medium rounded-b-xl
              px-4 py-2 bg-white
              transition-colors duration-200
              group-focus-within:bg-green-500 group-focus-within:text-white
            "
          type="submit"
        >
          Je prend contact
        </button>
      </form>
    </div>
  );
}
