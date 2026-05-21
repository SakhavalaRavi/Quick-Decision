import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

// Sample blog post data
const blogPosts: Record<string, any> = {
  "proven-strategies-better-life-decisions": {
    title: "10 Proven Strategies for Making Better Life Decisions",
    date: "May 15, 2026",
    readTime: "8 min read",
    category: "Life Decisions",
    content: `
      <p>Making important life decisions can be overwhelming. Whether you're choosing a career path, deciding where to live, or making relationship choices, the stakes feel high. Here are 10 proven strategies to help you make better decisions with confidence.</p>

      <h2>1. Define Your Values and Goals</h2>
      <p>Before making any major decision, clarify what matters most to you. Your values serve as a compass, guiding you toward choices that align with your authentic self. Take time to write down your top 5-10 values and consider how each option supports or conflicts with them.</p>

      <h2>2. Gather Relevant Information</h2>
      <p>Make informed decisions by researching thoroughly. Seek out reliable sources, talk to people with relevant experience, and consider multiple perspectives. However, avoid analysis paralysis – know when you have enough information to proceed.</p>

      <h2>3. Use the 10-10-10 Rule</h2>
      <p>Ask yourself: How will I feel about this decision in 10 minutes? 10 months? 10 years? This framework helps you balance immediate emotions with long-term consequences.</p>

      <h2>4. Consider the Opportunity Cost</h2>
      <p>Every choice means saying no to alternatives. What are you giving up by choosing option A over option B? Understanding opportunity costs helps you make more realistic assessments.</p>

      <h2>5. Sleep On It</h2>
      <p>Research shows that sleep improves decision-making. Your subconscious mind continues processing information while you rest, often leading to clearer insights in the morning.</p>

      <h2>6. Seek Diverse Perspectives</h2>
      <p>Talk to people with different backgrounds and viewpoints. They may see angles you've missed or challenge assumptions you didn't realize you were making.</p>

      <h2>7. Trust Your Gut (Sometimes)</h2>
      <p>Intuition is your brain's way of quickly processing patterns from past experiences. While it shouldn't be your only guide, don't ignore that gut feeling entirely – especially in areas where you have expertise.</p>

      <h2>8. Test Your Decision</h2>
      <p>When possible, try before you commit. Take a trial run, do a pilot project, or start small. This reduces risk and provides real-world data.</p>

      <h2>9. Set a Decision Deadline</h2>
      <p>Open-ended decisions create stress and drain energy. Set a reasonable deadline for making your choice, and commit to deciding by that date.</p>

      <h2>10. Accept Imperfection</h2>
      <p>There's rarely a perfect choice. Aim for "good enough" rather than perfect. Remember that you can often adjust course later if needed.</p>

      <h2>Conclusion</h2>
      <p>Better decision-making is a skill you can develop with practice. Use these strategies consistently, and you'll find yourself making choices with greater confidence and better outcomes. Remember, the goal isn't to never make mistakes – it's to make thoughtful decisions that align with your values and goals.</p>
    `
  },
  "complete-guide-career-decision-making": {
    title: "The Complete Guide to Career Decision Making",
    date: "May 12, 2026",
    readTime: "12 min read",
    category: "Career",
    content: `
      <p>Career decisions are among the most significant choices you'll make in life. Whether you're choosing your first job, considering a career change, or evaluating a promotion, this comprehensive guide will help you navigate these important decisions.</p>

      <h2>Understanding Your Career Values</h2>
      <p>Start by identifying what matters most to you in your career. Common career values include work-life balance, financial compensation, growth opportunities, making an impact, creativity, stability, and autonomy. Rank these values to understand your priorities.</p>

      <h2>Assessing Your Skills and Interests</h2>
      <p>Take inventory of your strengths, skills, and genuine interests. What activities energize you? What comes naturally? Where do you excel? The intersection of your skills and interests often points toward fulfilling career paths.</p>

      <h2>Researching Career Options</h2>
      <p>Thoroughly research potential career paths. Look beyond job titles to understand day-to-day responsibilities, required skills, typical career progression, salary ranges, and industry trends. Informational interviews with people in those roles provide invaluable insights.</p>

      <h2>Evaluating Job Offers</h2>
      <p>When comparing job offers, look beyond salary. Consider total compensation (benefits, bonuses, equity), growth opportunities, company culture, work-life balance, commute, and alignment with your long-term goals. Create a weighted scorecard to objectively compare options.</p>

      <h2>Making Career Changes</h2>
      <p>Career changes can be daunting but rewarding. Assess your transferable skills, identify skill gaps, and create a transition plan. Consider whether you need additional education or certifications. Network extensively in your target field and consider starting with side projects or freelance work to test the waters.</p>

      <h2>Dealing with Career Uncertainty</h2>
      <p>It's normal to feel uncertain about career decisions. Reduce uncertainty by gathering information, seeking mentorship, and taking small steps forward. Remember that careers are rarely linear – most successful people have made multiple pivots.</p>

      <h2>Long-term Career Planning</h2>
      <p>Think about where you want to be in 5, 10, and 20 years. What skills do you need to develop? What experiences would be valuable? Create a flexible roadmap that allows for adjustments as you learn and grow.</p>

      <h2>Conclusion</h2>
      <p>Career decisions require careful thought, but don't let perfectionism paralyze you. Make the best decision you can with the information available, commit to it fully, and trust that you can adjust course if needed. Your career is a journey, not a single destination.</p>
    `
  }
};

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = blogPosts[params.slug];
  
  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  return {
    title: post.title,
    description: post.content.substring(0, 160).replace(/<[^>]*>/g, ''),
  };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogPosts[params.slug];

  if (!post) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <article className="max-w-4xl mx-auto">
        {/* Back Link */}
        <Link href="/blog" className="text-primary-600 hover:underline mb-6 inline-block">
          ← Back to Blog
        </Link>

        {/* Header */}
        <header className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-sm font-semibold text-primary-600 bg-primary-50 px-3 py-1 rounded-full">
              {post.category}
            </span>
            <span className="text-sm text-gray-500">{post.readTime}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{post.title}</h1>
          <p className="text-gray-600">{post.date}</p>
        </header>

        {/* Content */}
        <div 
          className="prose prose-lg max-w-none"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        {/* CTA */}
        <div className="mt-12 bg-primary-50 rounded-lg p-8 text-center">
          <h3 className="text-2xl font-bold mb-4">Ready to Make Your Decision?</h3>
          <p className="text-gray-700 mb-6">
            Use our free decision-making tool to evaluate your options
          </p>
          <Link
            href="/decision-tool"
            className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition inline-block"
          >
            Try Decision Tool
          </Link>
        </div>
      </article>
    </div>
  );
}
