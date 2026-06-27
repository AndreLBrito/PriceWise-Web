import { Outlet } from 'react-router-dom';

export function AuthLayout() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-4 py-10 before:absolute before:-left-40 before:-top-40 before:size-[32rem] before:rounded-full before:bg-blue-600/20 before:blur-3xl after:absolute after:-bottom-52 after:-right-40 after:size-[34rem] after:rounded-full after:bg-violet-600/10 after:blur-3xl">
      <div className="relative z-10 w-full">
        <Outlet />
      </div>
    </main>
  );
}
