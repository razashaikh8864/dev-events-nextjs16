import ExploreBtn from "@/components/ExploreBtn";
import EventCard from "@/components/EventCard";
import events from '@/lib/constants';


export default function Page() {
  return (
    <main className="min-h-screen bg-[#050607] px-5 pt-14">
      {/* HERO */}
      <section className="mx-auto w-full max-w-md text-center">
        <h1 className="text-[26px] sm:text-4xl font-semibold leading-tight text-white">
          The Hub For Every{" "}
          <span className="bg-gradient-to-r from-white via-[#BFF3FF] to-[#6FE7FF] bg-clip-text text-transparent">
            Dev
          </span>
          <br />
          Event You Can&apos;t Miss
        </h1>

        <p className="mt-4 text-sm sm:text-base text-white/60">
          Hackathons, Meetups and Conferences, All in one Place
        </p>

        <div className="mt-6">
          <ExploreBtn />
        </div>
      </section>

      {/* FEATURED EVENTS */}
      <section className="mx-auto mt-16 w-full max-w-6xl">
        <h3 className="text-lg font-semibold text-white/90">Featured Events</h3>

        <ul className="mt-6 grid list-none grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 p-0">
          {events.map((event) => (
            <li key={event.title}>
              <EventCard {...event} />
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
