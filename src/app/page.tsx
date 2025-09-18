import Link from "next/link";
import Badge from "../components/Badge";
import Button from "../components/Button";
import Card from "../components/Card";

export default function Home() {
  return (
    <section className="space-y-12 text-center">
      <h1 className="text-4xl font-bold">Jamshaid Ameer</h1>
      <p className="text-lg text-gray-600">Welcome to my Next.js + Tailwind project</p>

      {/* Badges */}
      <div className="flex gap-3 justify-center">
        <Badge text="Next.js" />
        <Badge text="TypeScript" color="bg-blue-600" />
        <Badge text="TailwindCSS" color="bg-cyan-500" />
      </div>

      {/* Navigation */}
      <div className="flex gap-4 justify-center">
        <Link href="/about"><Button>About</Button></Link>
        <Link href="/services"><Button>Services</Button></Link>
        <Link href="/contact"><Button>Contact</Button></Link>
      </div>

      {/* Cards */}
      <div className="grid md:grid-cols-3 gap-6 mt-10">
        <Card title="Fast" description="Build blazing fast web apps." />
        <Card title="Responsive" description="Fully responsive design with Tailwind." />
        <Card title="Modern" description="Next.js + TypeScript for modern apps." />
      </div>
    </section>
  );
}
