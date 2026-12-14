"use client";

import { useTranslations } from "next-intl";
import { useActionState } from "react";
import { unlock, type UnlockState } from "@/actions/taispeantas";

const initialState: UnlockState = {};

export function TaispeantasGate() {
  const t = useTranslations("taispeantas");
  const [state, formAction, pending] = useActionState(unlock, initialState);

  return (
    <form action={formAction} className="max-w-md space-y-6">
      <div>
        <label
          htmlFor="password"
          className="mb-2 block text-sm tracking-widest uppercase"
        >
          {t("passwordLabel")}
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          autoFocus
          autoComplete="current-password"
          aria-invalid={state.error === "wrongPassword"}
          aria-describedby={state.error ? "password-error" : undefined}
          className="w-full border-b-2 border-black bg-transparent px-0 py-2 text-xl focus:border-red-600 focus:outline-none"
        />
      </div>

      {state.error && (
        <p
          id="password-error"
          role="alert"
          className="border-l-4 border-red-600 pl-4 text-sm font-bold"
        >
          {t(`errors.${state.error}`)}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="bg-black px-8 py-3 text-sm tracking-widest text-white uppercase transition-colors hover:bg-red-600 disabled:cursor-wait disabled:opacity-70"
      >
        {pending ? t("submitting") : t("submit")}
      </button>
    </form>
  );
}
