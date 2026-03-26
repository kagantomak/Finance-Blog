export default function AboutPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 mt-8">
      {/* About the Blog */}
      <h1 className="text-2xl font-semibold text-black">About the Blog</h1>
      <div className="mt-4 space-y-5 text-gray-700 leading-relaxed">
        <p>
  {/*Founded in 2025,*/} <em className="italic">Hidden Levers</em> is a blog that decodes the logic
  behind private capital deals. Here, I address questions in private
  markets by researching, analyzing data with mathematical tools, and
  interpreting my findings through an economic lens. My goal is to
  reveal why capital flows the way it does and to uncover the <em className="italic">levers </em>
  that direct and reroute it within private channels that are hidden
  from view.
</p>
        <p>
          I mainly write about growth rounds and buyouts, occasionally entering
          banking territory when relevant. Additionally, I map investor
          reasoning through terms, incentives, and capital structure. While the
          content can get technical, I balance it with playful economic
          commentary for you.
        </p>
      </div>

      {/* About Me */}
      <h2 className="mt-10 text-2xl font-semibold text-black">About Me</h2>
      <div className="mt-4 space-y-5 text-gray-700 leading-relaxed">
        <p>
          I’m an undergraduate student double majoring in Finance
          and Mathematics. I’m from Türkiye, studying in the United States, with
          early banking experience through internships.
        </p>
        <p>
          I approach each question I pick on this blog as a puzzle. Piece by
          piece, I work toward answers to questions that are initially
          confusing. I started this blog out of curiosity about private capital,
          and this is where I share what I’m learning. And when I’m not
          writing, you’ll find me on the sand, under the sun, sipping an
          ice-cold soda.
        </p>
      </div>
    </section>
  );
}
