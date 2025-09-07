import StartupCard from "@/components/StartupCard";
import SearchForm from "../../components/SearchForm";

export default async function Home({searchParams}: {
  searchParams: Promise<{ query?: string}>
}) {

  const query = (await searchParams).query;

  const posts = [{
    _createdAt: new Date(),
    views: 52,
    author: {_id:1, name: "Ravindu"},
    _id: 1,
    description: 'This is description.',
    image: 'https://media.istockphoto.com/id/1265024528/photo/no-better-adventure-buddy.jpg?s=1024x1024&w=is&k=20&c=tObIEgQAXKm_OQwuZ0xNXA-U0QMXx2Okgm_L6Ew9Ygk=',
    category: "Robots",
    title: "We Robots"
  }];

  return (
    <>
      <section className="blue_container font-work-sans">
        <h1 className="heading">Pitch your StartUp, <br /> Connect With Entrepreneurs</h1>

        <p className="sub-heading !max-w-3xl">Submit Ideas, Vote on Pitches, and Get Noticed in Virtual Competition.</p>

        <SearchForm query={query}/>
      </section>

      <section className="section_container font-work-sans">
        <p className="text-30-semibold">
          {query ? `Search results for "${query}` : 'All Startups'}
        </p>

        <ul className="mt-7 card_grid">
          {posts?.length > 0 ? (
            posts.map((post:StartupCardType) => (
              <StartupCard key={post?._id} post={post}/>
            ))
          ) : (
            <p className="no-results">No Startups Found!</p>
          )}
        </ul>
      </section>
    </>
  );
}
