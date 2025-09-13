import Head from "next/head";
import Medallion from "../components/Medallion";
import Header from "../components/Header";

const sample = [
  { title: "Upwork", tag: "Freelance", href: "https://www.upwork.com", reliable: true },
  { title: "Fiverr", tag: "Microtasks", href: "https://www.fiverr.com", reliable: true },
  { title: "Freelancer", tag: "Global", href: "https://www.freelancer.com", reliable: true },
  { title: "Toptal", tag: "Premium", href: "https://www.toptal.com", reliable: true },
  { title: "RemoteOK", tag: "Remote", href: "https://remoteok.com", reliable: true },
  { title: "PeoplePerHour", tag: "Hourly", href: "https://www.peopleperhour.com", reliable: true }
];

export default function Home() {
  return (
    <>
      <Head>
        <title>Global Freelance Hub</title>
        <meta name="viewport" content="width=device-width,initial-scale=1" />
      </Head>

      <main className="min-h-screen px-4 pb-8 pt-4 max-w-md mx-auto">
        <Header />
        <section className="mt-2">
          <p className="text-sm text-gray-600">Plateformes fiables et bien rémunérées — accèder après inscription. (Prototype)</p>

          <div className="mt-4 grid grid-cols-3 gap-4 justify-items-center">
            {sample.map((s) => (
              <Medallion key={s.title} title={s.title} tag={s.tag} href={s.href} reliable={s.reliable} />
            ))}
          </div>
        </section>

        <footer className="mt-8 text-xs text-gray-500 text-center">
          Prototype — pages légales, auth complète et base de données à intégrer
        </footer>
      </main>
    </>
  );
}