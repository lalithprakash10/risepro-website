
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="bg-neutral-50 text-neutral-900">
      {/* HERO */}
      <section className="min-h-screen flex items-center justify-center px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-5xl font-bold mb-4">Design. Visualise. Experience.</h1>
          <p className="text-lg max-w-xl mb-6">
            RisePro Design & Visualisation delivers interior design, CGI imagery, walkthroughs, and immersive VR experiences for residential and hospitality projects.
          </p>
          <div className="flex gap-4">
            <Button>View Our Work</Button>
            <Button variant="outline">Start Your Project</Button>
          </div>
        </motion.div>
      </section>
      {/* SERVICES */}
      <section className="py-20 px-6 grid md:grid-cols-4 gap-6">
        {["Interior Design", "CGI Visualisation", "Walkthrough Animations", "VR Experiences"].map((service) => (
          <Card key={service} className="rounded-2xl shadow-sm">
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold mb-2">{service}</h3>
              <p className="text-sm text-neutral-600">
                Professional, design-led solutions tailored to client approval, marketing, and construction confidence.
              </p>
            </CardContent>
          </Card>
        ))}
      </section>
      {/* PROCESS */}
      <section className="bg-white py-20 px-6">
        <h2 className="text-3xl font-bold mb-10">Our Process</h2>
        <ol className="grid md:grid-cols-6 gap-4 text-sm">
          {["Brief", "Concept Design", "Design Development", "CGI Production", "Immersive Delivery", "Handover"].map((step, i) => (
            <li key={i} className="p-4 border rounded-xl">{i + 1}. {step}</li>
          ))}
        </ol>
      </section>
      {/* PORTFOLIO */}
      <section className="py-20 px-6">
        <h2 className="text-3xl font-bold mb-6">Selected Projects</h2>
        <p className="text-neutral-600 max-w-xl mb-8">
          Residential interiors and hospitality spaces designed and visualised to support confident client decisions.
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          {[1, 2, 3].map((p) => (
            <div key={p} className="aspect-video bg-neutral-200 rounded-xl" />
          ))}
        </div>
      </section>
      {/* CTA */}
      <section className="bg-neutral-900 text-white py-20 px-6 text-center">
        <h2 className="text-3xl font-bold mb-4">Let’s Design Your Space Before It’s Built</h2>
        <p className="mb-6">Book a consultation and bring your project to life.</p>
        <Button variant="secondary">Contact Us</Button>
      </section>
      {/* FOOTER */}
      <footer className="py-10 px-6 text-sm text-neutral-500">
        © {new Date().getFullYear()} RisePro Design & Visualisation. All rights reserved.
      </footer>
    </main>
  );
}
