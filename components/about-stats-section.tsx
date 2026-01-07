export function AboutStatsSection() {
  return (
    <section className="bg-gray-100 py-16">
      <div className="container mx-auto px-6">
        {/* Introduction Text */}
        <div className="mb-16">
          <p className="text-2xl md:text-3xl font-bold leading-relaxed text-balance">
            For more than four decades, we've delivered innovations that have helped build entire industries. The
            following facts and figures highlight some of the many ways we continue to deliver innovations for our
            customers, partners, and communities.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Scale Card */}
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold mb-6">Scale</h2>
            <ul className="space-y-4">
              <li className="flex items-start">
                <span className="mr-3 mt-1.5 h-1.5 w-1.5 rounded-full bg-black flex-shrink-0" />
                <span>US$57B in revenue in FY2025</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3 mt-1.5 h-1.5 w-1.5 rounded-full bg-black flex-shrink-0" />
                <span>US$90B+ in R&D since FY2012</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3 mt-1.5 h-1.5 w-1.5 rounded-full bg-black flex-shrink-0" />
                <span>US$110B+ spent on 150+ acquisitions</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3 mt-1.5 h-1.5 w-1.5 rounded-full bg-black flex-shrink-0" />
                <span>162,000 employees</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3 mt-1.5 h-1.5 w-1.5 rounded-full bg-black flex-shrink-0" />
                <span>18,000 customer support and service specialists, speaking 20+ languages</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3 mt-1.5 h-1.5 w-1.5 rounded-full bg-black flex-shrink-0" />
                <span>29,000 consulting experts</span>
              </li>
            </ul>
          </div>

          {/* Innovation Card */}
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold mb-6">Innovation</h2>
            <ul className="space-y-4">
              <li className="flex items-start">
                <span className="mr-3 mt-1.5 h-1.5 w-1.5 rounded-full bg-black flex-shrink-0" />
                <span>World's first autonomous database</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3 mt-1.5 h-1.5 w-1.5 rounded-full bg-black flex-shrink-0" />
                <span>Industry's broadest and deepest suite of AI-powered cloud applications</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3 mt-1.5 h-1.5 w-1.5 rounded-full bg-black flex-shrink-0" />
                <span>
                  World's largest EHR implementation, serving more than 9.5 million beneficiaries spanning the United
                  States, Europe, and the Asia Pacific region
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-3 mt-1.5 h-1.5 w-1.5 rounded-full bg-black flex-shrink-0" />
                <span>5 million registered members of NeXT's customer and developer communities</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3 mt-1.5 h-1.5 w-1.5 rounded-full bg-black flex-shrink-0" />
                <span>469 independent user communities in 97 countries representing more than 1 million members</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
