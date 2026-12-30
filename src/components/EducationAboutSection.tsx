import { ACADEMIC_SUMMARY, PROFILE, SEMESTER_RESULTS } from '../data/portfolioData';

export function EducationAboutSection() {
  return (
    <section
      id="about"
      className="border-t border-[#D8D3C9] bg-[#FFFFFF]"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28">
        {/* About statement */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-3 text-center lg:col-span-4 lg:text-center">
            <h2
              className="font-display text-3xl font-bold tracking-tight text-[#1D2636] md:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              About
            </h2>
            <p className="font-display text-xl font-semibold leading-snug text-[#845C2E] md:text-2xl">
              Exploring Technology, Embracing Innovation.
            </p>
          </div>

          <div className="space-y-5 lg:col-span-8">
            <p className="text-base leading-relaxed text-[#555F6E] md:text-lg">
              I am a Bachelor of Computer Applications (BCA) student at Dwaraka Doss Goverdhan Doss
              Vaishnav College, Chennai, with a strong interest in technology, programming and
              exploring innovative digital solutions.
            </p>
            <p className="text-base leading-relaxed text-[#555F6E]">
              I enjoy building responsive and user-friendly web interfaces while exploring different
              areas of technology. My technical knowledge includes HTML, CSS, JavaScript, Python,
              C++, Java, Data Structures, MySQL and Excel. I also have an interest in data analytics
              and visualisation using tools like Tableau.
            </p>
            <p className="text-base leading-relaxed text-[#555F6E]">
              I believe in continuous learning, hands-on practice and creative problem-solving. I am
              always eager to explore new technologies, strengthen my technical abilities and turn
              ideas into meaningful solutions.
            </p>
          </div>
        </div>

        {/* Education anchor */}
        <div
          id="education"
          className="mt-20 scroll-mt-24 border-t border-[#D8D3C9] pt-16"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-3 text-center lg:col-span-4">
              <h2
                className="font-display text-3xl font-bold tracking-tight text-[#1D2636] md:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Education
              </h2>
              <p className="font-display text-base font-semibold text-[#845C2E] md:text-lg">
                Academic Foundation
              </p>
              <p className="text-sm leading-relaxed text-[#555F6E]">
                Building a strong foundation in technology and innovation.
              </p>
            </div>

            <div className="space-y-8 lg:col-span-8">
              <div className="flex flex-col justify-between gap-2 border-b border-[#D8D3C9] pb-6 sm:flex-row sm:items-baseline">
                <div>
                  <h4 className="font-display text-xl font-bold tracking-tight text-[#1D2636] md:text-2xl">
                    {PROFILE.college}
                  </h4>
                  <p className="mt-1 text-base font-medium text-[#555F6E]">
                    {PROFILE.degree}
                  </p>
                  <p className="mt-1 text-sm text-[#636C79]">{PROFILE.location}</p>
                </div>
                <p className="shrink-0 font-mono text-sm font-medium text-[#845C2E] tabular-nums">
                  2nd Year · Current
                </p>
              </div>

              {/* Replaced only the previous 01 / 02 / 03 coursework items */}
              <div className="grid grid-cols-1 items-stretch gap-6 pt-2 md:grid-cols-12">
                {/* BCA – Semester-wise Academic Performance */}
                <div className="flex flex-col rounded-2xl border border-[#D8D3C9] bg-[#F7F3EB] p-6 md:col-span-7">
                  <h5 className="font-display text-lg font-bold tracking-tight text-[#1D2636]">
                    BCA – Semester-wise Academic Performance
                  </h5>

                  <div className="mt-5 flex-1 divide-y divide-[#D8D3C9]">
                    {SEMESTER_RESULTS.map((item) => (
                      <div key={item.semester} className="py-4 first:pt-1 last:pb-1">
                        <div className="flex items-center justify-between gap-3">
                          <p className="text-sm font-semibold text-[#1D2636]">
                            {item.semester}
                          </p>
                          <span className="text-xs font-medium text-[#845C2E]">
                            {item.status}
                          </span>
                        </div>

                        <p className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#1D2636] tabular-nums">
                          {item.gpa.toFixed(2)}{' '}
                          <span className="text-base font-medium text-[#636C79]">/ 10</span>
                        </p>

                        <div
                          aria-hidden="true"
                          className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#E3DDD2]"
                        >
                          <div
                            className="h-full rounded-full bg-[#9E7342]"
                            style={{ width: `${Math.min(100, item.gpa * 10)}%` }}
                          />
                        </div>

                        <p className="mt-2 text-xs text-[#636C79]">
                          Semester GPA · {item.longTerm}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Overall Academic Summary */}
                <div className="flex flex-col justify-between rounded-2xl border border-[#1D2636] bg-[#1D2636] p-6 text-[#F7F3EB] md:col-span-5">
                  <div>
                    <h5 className="font-display text-lg font-bold tracking-tight text-[#F7F3EB]">
                      Overall Academic Summary
                    </h5>

                    <div className="mt-6 grid grid-cols-2 gap-4">
                      <div>
                        <p className="font-display text-3xl font-bold tracking-tight text-[#D4B082] tabular-nums">
                          {ACADEMIC_SUMMARY.cgpa}
                        </p>
                        <p className="mt-1 text-xs leading-snug text-[#D8D3C9]">
                          {ACADEMIC_SUMMARY.cgpaLabel}
                        </p>
                      </div>

                      <div>
                        <p className="font-display text-3xl font-bold tracking-tight text-[#F7F3EB] tabular-nums">
                          {ACADEMIC_SUMMARY.semestersCompleted}
                        </p>
                        <p className="mt-1 text-xs leading-snug text-[#D8D3C9]">
                          {ACADEMIC_SUMMARY.semestersLabel}
                        </p>
                      </div>
                    </div>
                  </div>

                  <dl className="mt-8 space-y-3 border-t border-[#313D52] pt-5 text-xs leading-relaxed">
                    <div>
                      <dt className="font-medium text-[#D4B082]">Degree</dt>
                      <dd className="mt-0.5 text-sm font-medium text-[#F7F3EB]">
                        {ACADEMIC_SUMMARY.degree}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-medium text-[#D4B082]">Institution</dt>
                      <dd className="mt-0.5 text-sm font-medium text-[#F7F3EB]">
                        {ACADEMIC_SUMMARY.institution}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-medium text-[#D4B082]">Duration</dt>
                      <dd className="mt-0.5 font-mono text-sm font-medium text-[#F7F3EB] tabular-nums">
                        {ACADEMIC_SUMMARY.duration}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
