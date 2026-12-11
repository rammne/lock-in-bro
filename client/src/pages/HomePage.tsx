import { useEffect, useState, type FormEvent } from "react";
import { api, type Course, type Me } from "../lib/api";
import { supabase } from "../lib/supabase";
import { button, card, input } from "../ui";
import CoursePage from "./CoursePage";

export default function HomePage() {
  const [me, setMe] = useState<Me | null>(null);
  const [courses, setCourses] = useState<Course[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [openCourse, setOpenCourse] = useState<Course | null>(null);

  async function refresh() {
    try {
      setCourses(await api.listCourses());
    } catch (e) {
      setError((e as Error).message);
    }
  }

  useEffect(() => {
    api
      .me()
      .then(setMe)
      .catch((e: Error) => setError(e.message));
    refresh();
  }, []);

  if (!me) return <p className="p-6">{error ?? "Loading…"}</p>;

  return (
    <div className="mx-auto max-w-2xl space-y-6 p-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Lock In Bro</h1>
          <p className="text-sm text-slate-500">
            {me.email} · {me.u_role}
          </p>
        </div>
        <button
          className="text-sm text-slate-600 hover:underline"
          onClick={() => supabase.auth.signOut()}
        >
          Log out
        </button>
      </header>

      {openCourse ? (
        <CoursePage
          key={openCourse.id}
          course={openCourse}
          role={me.u_role}
          onBack={() => setOpenCourse(null)}
        />
      ) : (
        <>
          {me.u_role === "instructor" ? (
            <CreateCourse onCreated={refresh} />
          ) : (
            <JoinCourse onJoined={refresh} />
          )}
          {error && <p className="text-sm text-red-600">{error}</p>}

          <section className={card}>
            <h2 className="mb-3 font-semibold">
              {me.u_role === "instructor" ? "My classes" : "Classes I joined"}
            </h2>
            {courses.length === 0 ? (
              <p className="text-sm text-slate-500">None yet.</p>
            ) : (
              <ul className="divide-y divide-slate-100">
                {courses.map((c) => (
                  <li
                    key={c.id}
                    className="flex items-center justify-between py-2"
                  >
                    <button
                      className="text-left hover:underline"
                      onClick={() => setOpenCourse(c)}
                    >
                      <span className="font-medium">{c.code}</span> · {c.name}
                    </button>
                    {c.join_code && (
                      <code className="rounded bg-indigo-50 px-2 py-1 font-mono tracking-widest text-indigo-700">
                        {c.join_code}
                      </code>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </section>
        </>
      )}
    </div>
  );
}

function CreateCourse({ onCreated }: { onCreated: () => void }) {
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [msg, setMsg] = useState<string | null>(null);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    try {
      const course = await api.createCourse(name, code);
      setMsg(`Created. Join code: ${course.join_code}`);
      setName("");
      setCode("");
      onCreated();
    } catch (err) {
      setMsg((err as Error).message);
    }
  }

  return (
    <form onSubmit={onSubmit} className={`${card} space-y-3`}>
      <h2 className="font-semibold">Create a class</h2>
      <div className="flex gap-2">
        <input
          className={input}
          placeholder="Course code (CS101)"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          required
        />
        <input
          className={input}
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>
      <button className={button}>Create</button>
      {msg && <p className="text-sm text-slate-600">{msg}</p>}
    </form>
  );
}

function JoinCourse({ onJoined }: { onJoined: () => void }) {
  const [joinCode, setJoinCode] = useState("");
  const [msg, setMsg] = useState<string | null>(null);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    try {
      const { course, alreadyEnrolled } = await api.joinCourse(joinCode);
      setMsg(
        alreadyEnrolled
          ? `You're already in ${course.name}.`
          : `Joined ${course.name}!`,
      );
      setJoinCode("");
      onJoined();
    } catch (err) {
      setMsg((err as Error).message);
    }
  }

  return (
    <form onSubmit={onSubmit} className={`${card} flex gap-2`}>
      <input
        className={`${input} font-mono uppercase tracking-widest`}
        placeholder="Class code"
        maxLength={10}
        value={joinCode}
        onChange={(e) => setJoinCode(e.target.value)}
        required
      />
      <button className={button}>Join</button>
      {msg && (
        <p className="self-center whitespace-nowrap text-sm text-slate-600">
          {msg}
        </p>
      )}
    </form>
  );
}
