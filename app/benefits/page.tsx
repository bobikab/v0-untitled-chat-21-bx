import Navigation from "@/components/navigation"
import Image from "next/image"

export default function BenefitsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="relative min-h-screen bg-[#f5f5f0] flex items-center justify-center px-6 py-20 overflow-hidden">
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-semibold text-gray-900 mb-8 leading-tight">
            We count on you.
            <br />
            And you can count on us.
          </h1>

          <p className="text-xl md:text-2xl lg:text-3xl text-gray-800 max-w-4xl mx-auto leading-relaxed">
            Next is Next because the world&apos;s most dedicated, passionate people make a difference in the lives of
            our customers. And that inspires us to make a difference in the lives of our employees.
          </p>
        </div>

        {/* Person working image in bottom right */}
        <div className="absolute bottom-0 right-0 w-1/3 h-1/2 hidden lg:block">
          <Image
            src="/person-working-at-desk-from-above.jpg"
            alt="Person working at desk"
            fill
            className="object-cover object-top"
          />
        </div>
      </section>

      {/* Family Benefits Section */}
      <section className="relative min-h-screen flex items-center">
        <div className="absolute inset-0">
          <Image src="/woman-smiling-outdoors-in-nature-with-green-foliag.jpg" alt="Woman smiling outdoors" fill className="object-cover" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-white">
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-semibold mb-8 leading-tight text-[#f5e6d3]">
              Feel good
              <br />
              for your whole
              <br />
              family.
            </h2>

            <p className="text-lg md:text-xl leading-relaxed">
              Our medical coverage plans include family-friendly features such as well-child exams, childhood
              immunizations, and fertility treatments. And because we know there&apos;s more than one way to bring a new
              child into your family, we support all kinds of new parents with paid leave and our gradual return-to-work
              program. You also get paid time away if you need to care for an ill family member and free guidance to
              help you find childcare, eldercare, legal referrals, and more.
            </p>
          </div>
          <div />
        </div>
      </section>

      {/* Health & Wellness Section */}
      <section className="relative min-h-screen flex items-center bg-black">
        <div className="absolute inset-0">
          <Image
            src="/testimonial-3.png"
            alt="Professional woman in office"
            fill
            className="object-cover opacity-80"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-white">
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-semibold mb-8 leading-tight">
              <span className="text-[#f4a582]">Feel good</span>
              <br />
              in body and mind.
            </h2>

            <p className="text-lg md:text-xl leading-relaxed">
              Everyone has different needs and schedules, and that&apos;s why we offer multiple flexible medical plans
              that cover both physical and mental healthcare. In addition, employees have the option to access medical
              professionals from almost anywhere and get free confidential counseling — virtual or in person. For those
              working at major Next campuses, onsite doctors and nurses at our wellness centers collaborate with
              dietitians, acupuncturists, and our fitness centers to offer everything from intense workouts to soothing
              meditation. Those working farther away could be eligible for help with fitness-related expenses.
            </p>
          </div>
          <div />
        </div>
      </section>

      {/* We See the Whole You Section */}
      <section className="bg-[#f5f5f0] py-24 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-[#6b5344] mb-8 leading-relaxed">
            <span className="font-bold">We see the whole you.</span> At Next, we approach everything we do with a deeper
            level of care and respect for your personal experience. You can sense it in our products, our stores, and
            also the ways we invest in our employees.
          </h2>

          <p className="text-xl md:text-2xl text-gray-700 leading-relaxed">
            It&apos;s a recognition of us all as individuals, who thrive when we have the resources that meet our own
            unique needs. That&apos;s why Next offers all kinds of ways to experience well-being, confidence, and
            satisfaction. Because when you feel good, you feel like you can do your best work and live your best life.
          </p>
        </div>
      </section>

      {/* Financial Benefits Section with Roger */}
      <section className="relative min-h-screen flex items-center bg-[#f5f5f0]">
        <div className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-semibold mb-8 leading-tight">
              <span className="text-[#7b9cb8]">Feel good</span>
              <br />
              <span className="text-gray-900">financially.</span>
            </h2>

            <p className="text-lg md:text-xl text-gray-900 leading-relaxed mb-8">
              At Next, we make sure women earn the same as men performing similar work. As part of that effort, your
              salary history is history — we won&apos;t ask. Every employee here also has the opportunity to become a
              Next shareholder, because all are eligible for stock grants and also a discount when purchasing Next
              stock. To help you prepare for retirement, our 401(k) matching can help you meet your savings goals. And
              to help you prepare for the unexpected, you&apos;ll have the security of multiple forms of income
              protection.
            </p>

            <p className="text-lg font-semibold text-gray-900">Roger, Next Store</p>
          </div>

          <div className="relative h-[600px] lg:h-[700px]">
            <Image
              src="/professional-man-with-glasses-smiling-portrait.jpg"
              alt="Roger from Next Store"
              fill
              className="object-cover rounded-lg"
            />
          </div>
        </div>
      </section>

      {/* Professional Growth Section with Jeremy */}
      <section className="relative min-h-screen flex items-center bg-gradient-to-br from-blue-100 to-blue-50">
        <div className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-semibold mb-8 leading-tight">
              <span className="text-gray-500">Feel good</span>
              <br />
              <span className="text-gray-900">when you grow.</span>
            </h2>

            <p className="text-lg md:text-xl text-gray-900 leading-relaxed mb-8">
              Plan on developing both professionally and personally. Next University creates classes, seminars, and
              beyond-the-classroom tools that help employees understand Next&apos;s culture, organization, values, and
              role in the world. You can sharpen general business and software skills through online classes and pick up
              some know-how from a variety of personal finance seminars. For more formal education related to advancing
              your career at Next, we&apos;ll reimburse you for certain educational expenses, including tuition.
            </p>

            <p className="text-lg font-semibold text-gray-900 mb-1">Jeremy, Software Engineering Programs</p>
            <p className="text-base text-gray-700">San Diego, USA</p>
          </div>

          <div className="relative h-[600px] lg:h-[700px]">
            <Image
              src="/professional-man-smiling-portrait-headshot.jpg"
              alt="Jeremy from Software Engineering Programs"
              fill
              className="object-cover rounded-lg"
            />
          </div>
        </div>
      </section>

      {/* Discover Roles CTA Section */}
      <section className="bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Cards Section */}
          <div className="grid md:grid-cols-2 gap-8 mb-20">
            {/* Shared Values Card */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-lg">
              <div className="p-8">
                <div className="flex gap-4 mb-8">
                  <div className="relative w-32 h-32 rounded-lg overflow-hidden">
                    <Image src="/employee-portrait-with-purple-background.jpg" alt="Employee 1" fill className="object-cover" />
                  </div>
                  <div className="relative w-32 h-32 rounded-lg overflow-hidden">
                    <Image src="/employee-portrait-with-blue-background.jpg" alt="Employee 2" fill className="object-cover" />
                  </div>
                  <div className="relative w-32 h-32 rounded-lg overflow-hidden">
                    <Image src="/employee-portrait-with-colorful-pattern-background.jpg" alt="Employee 3" fill className="object-cover" />
                  </div>
                </div>

                <button className="px-8 py-3 border-2 border-gray-900 rounded-full text-gray-900 font-medium hover:bg-gray-900 hover:text-white transition-colors">
                  Learn more
                </button>
              </div>
            </div>

            {/* Next Benefits Card */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-lg relative">
              <div className="relative h-full min-h-[300px]">
                <Image src="/two-employees-smiling-together-professional.jpg" alt="Next employees" fill className="object-cover" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <button className="px-8 py-4 bg-white rounded-full text-gray-900 font-medium hover:bg-gray-100 transition-colors shadow-lg">
                    Learn more
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Discover Roles Section */}
          <div className="bg-gradient-to-br from-gray-100 to-gray-50 rounded-3xl py-16 px-6 text-center">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-gray-900 mb-6 leading-tight">
              Discover roles. And help us discover you.
            </h2>

            <p className="text-xl md:text-2xl text-gray-700 mb-12 max-w-4xl mx-auto">
              Find a role that matches your interests. Or introduce yourself, and we&apos;ll get in touch if
              there&apos;s a role that&apos;s a good match.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button className="px-8 py-4 border-2 border-gray-900 rounded-full text-gray-900 font-medium hover:bg-gray-900 hover:text-white transition-colors text-lg">
                Search available roles
              </button>
              <button className="px-8 py-4 border-2 border-gray-900 rounded-full text-gray-900 font-medium hover:bg-gray-900 hover:text-white transition-colors text-lg">
                Complete your profile
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
