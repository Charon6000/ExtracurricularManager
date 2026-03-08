"use client";

import { MaterialIcon } from "@/components/material-icon";

export default function LoginPage() {
  return (
    <div className="relative min-h-screen w-full flex flex-col overflow-x-hidden bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100">
      <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-slate-200 dark:border-slate-800 px-6 py-4 lg:px-40">
        <div className="flex items-center gap-3 text-slate-900 dark:text-slate-100">
          <div className="size-8 text-primary">
            <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
              <path
                clipRule="evenodd"
                d="M24 18.4228L42 11.475V34.3663C42 34.7796 41.7457 35.1504 41.3601 35.2992L24 42V18.4228Z"
                fill="currentColor"
                fillRule="evenodd"
              />
              <path
                clipRule="evenodd"
                d="M24 8.18819L33.4123 11.574L24 15.2071L14.5877 11.574L24 8.18819ZM9 15.8487L21 20.4805V37.6263L9 32.9945V15.8487ZM27 37.6263V20.4805L39 15.8487V32.9945L27 37.6263ZM25.354 2.29885C24.4788 1.98402 23.5212 1.98402 22.646 2.29885L4.98454 8.65208C3.7939 9.08038 3 10.2097 3 11.475V34.3663C3 36.0196 4.01719 37.5026 5.55962 38.098L22.9197 44.7987C23.6149 45.0671 24.3851 45.0671 25.0803 44.7987L42.4404 38.098C43.9828 37.5026 45 36.0196 45 34.3663V11.475C45 10.2097 44.2061 9.08038 43.0155 8.65208L25.354 2.29885Z"
                fill="currentColor"
                fillRule="evenodd"
              />
            </svg>
          </div>
          <h2 className="text-xl font-extrabold leading-tight tracking-tight">
            Dom na Skraju
          </h2>
        </div>
      </header>

      <main className="flex flex-1 items-center justify-center p-6">
        <div className="w-full max-w-[480px] bg-white dark:bg-slate-900/50 p-8 lg:p-12 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800">
          <div className="flex flex-col gap-2 mb-8 text-center sm:text-left">
            <h1 className="text-slate-900 dark:text-slate-100 text-3xl font-black leading-tight tracking-tight">
              Witaj ponownie
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-base font-normal">
              Panel administracyjny dla wolontariuszy i superadminow.
            </p>
          </div>

          <form
            className="flex flex-col gap-5"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="flex flex-col gap-2">
              <label className="text-slate-700 dark:text-slate-200 text-sm font-semibold leading-normal">
                Adres e-mail
              </label>
              <div className="relative">
                <MaterialIcon
                  icon="mail"
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  className="flex w-full rounded-xl text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary/50 border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 h-14 pl-12 pr-4 placeholder:text-slate-400 text-base font-normal"
                  placeholder="twoj@email.pl"
                  type="email"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center">
                <label className="text-slate-700 dark:text-slate-200 text-sm font-semibold leading-normal">
                  Haslo
                </label>
              </div>
              <div className="relative flex items-center">
                <MaterialIcon
                  icon="lock"
                  className="absolute left-4 text-slate-400"
                />
                <input
                  className="flex w-full rounded-xl text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary/50 border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 h-14 pl-12 pr-12 placeholder:text-slate-400 text-base font-normal"
                  placeholder="••••••••"
                  type="password"
                />
                <button
                  className="absolute right-4 text-slate-400 hover:text-primary transition-colors"
                  type="button"
                >
                  <MaterialIcon icon="visibility" />
                </button>
              </div>
              <div className="flex justify-end mt-1">
                <a
                  className="text-primary text-sm font-medium hover:underline"
                  href="#"
                >
                  Zapomnialesz hasla?
                </a>
              </div>
            </div>

            <button
              className="mt-4 flex h-14 w-full items-center justify-center rounded-xl bg-primary text-slate-900 text-base font-bold tracking-tight hover:opacity-90 transition-opacity"
              type="submit"
            >
              Zaloguj sie
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-slate-100 dark:border-slate-800 flex items-center justify-center gap-4 text-xs font-medium text-slate-400 uppercase tracking-widest">
            <div className="flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-primary" />
              Wolontariusz V1
            </div>
            <div className="flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-primary" />
              Superadmin A1
            </div>
          </div>
        </div>
      </main>

      <footer className="p-6 text-center text-slate-400 text-sm">
        <p>&copy; 2024 Dom na Skraju. Wszystkie prawa zastrzeżone.</p>
      </footer>

      <div className="fixed top-0 right-0 -z-10 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none" />
      <div className="fixed bottom-0 left-0 -z-10 w-1/3 h-1/2 bg-gradient-to-tr from-primary/10 to-transparent blur-3xl pointer-events-none" />
    </div>
  );
}
