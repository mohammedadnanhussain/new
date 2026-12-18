import Image from "next/image"
import Link from "next/link"
import styles from "./article.module.css"

const sections = [
  { id: "what-is-an-ai-receptionist", label: "What Is an AI Receptionist?" },
  { id: "missed-calls", label: "The Cost of Missed Calls" },
  { id: "features", label: "What It Can Do" },
  { id: "comparison", label: "How the Options Compare" },
  { id: "use-cases", label: "Use Cases by Industry" },
  { id: "cost", label: "Pricing and Break-even" },
  { id: "choose-a-provider", label: "Choosing a Provider" },
  { id: "staff-support", label: "When Staff Need to Step In" },
  { id: "setup", label: "How to Get Started" },
  { id: "faq", label: "Frequently Asked Questions" },
]

function Contents() {
  return (
    <nav aria-label="Article sections">
      <ul className={styles.contentsList}>
        {sections.map((section) => (
          <li key={section.id}><a href={"#" + section.id}>{section.label}</a></li>
        ))}
      </ul>
    </nav>
  )
}

export function ReceptionistArticle({ title, description }: { title: string; description: string }) {
  return (
    <article className={styles.article}>
      <header className={styles.intro}>
        <Link className={styles.back} href="/blog"><span aria-hidden="true">&larr;</span> Back to Blog</Link>
        <p className={styles.meta}><span>Voice AI</span> <span aria-hidden="true">·</span> 8 min read</p>
        <h1>{title}</h1>
        <p className={styles.deck}>{description}</p>
        <div className={styles.author}>
          <span className={styles.avatar} aria-hidden="true">MA</span>
          <div><strong>Mohammed Adnan Hussain</strong><span>AS Scale</span></div>
        </div>
      </header>
      <figure className={styles.hero}>
        <Image src="/images/blog/ai-receptionist-for-small-business/ai-receptionist-for-small-business-featured.webp"
          alt="AI receptionist for small business shown as a phone with a voice wave and calendar" width={1200} height={720} priority />
        <figcaption>Never miss a customer call again.</figcaption>
      </figure>
      <div className={styles.readingGrid}>
        <aside className={styles.sidebar} aria-label="Article navigation">
          <div className={styles.desktopContents}>
            <strong>On this page</strong>
            <Contents />
          </div>
          <details className={styles.mobileContents}>
            <summary>On this page</summary>
            <Contents />
          </details>
        </aside>
        <div className={styles.prose}>
          <p>The phone rings while you’re with a customer, at lunch, or closing up for the day. By the time you can call back, the person who wanted an appointment may have booked somewhere else.</p>
          <p>An AI receptionist gives callers an answer when your team is busy or off the clock. Depending on how you set it up, it can answer questions, book appointments, take down contact details, and transfer calls to your staff. For dental clinics, vet practices, groomers, and salons, a good place to start is with the calls your team already handles the same way every day.</p>
          <section className={styles.section} aria-labelledby="what-is-an-ai-receptionist">
            <h2 id="what-is-an-ai-receptionist">What Is an AI Receptionist?</h2>
            <p>An AI receptionist is a voice assistant that answers your business phone and talks to callers. It uses the information and rules you provide, such as opening hours, service prices, and booking policies. With the right calendar connection, it can offer available times and confirm an appointment during the call.</p>
            <p>A caller might say, “I need to move my Thursday appointment to next week.” The receptionist can check the schedule, offer a new slot, and confirm the change if it has permission to update that booking.</p>
            <figure>
              <Image src="/images/blog/ai-receptionist-for-small-business/ai-receptionist-answering-business-call.webp"
                alt="Ringing smartphone beside a voice waveform and calendar icon" width={800} height={600} />
              <figcaption>A caller can ask about availability and book during the same call.</figcaption>
            </figure>
            <p>You may also see this type of tool called an AI answering service, AI phone agent, or virtual receptionist. Check who actually answers the phone when you compare services. Some virtual receptionists are staffed by people, and some AI services include a live operator for selected calls. <a href="https://smith.ai/ai-receptionist">Smith.ai’s AI receptionist and live agent options</a>.</p>
          </section>
          <section className={styles.section} aria-labelledby="missed-calls">
            <h2 id="missed-calls">What Missed Calls Really Cost Your Business</h2>
            <p>Start with a week of call logs. Count the missed calls, remove repeat calls and spam, and check how many prospective customers your team reached later. The calls worth estimating are the ones that might have turned into bookings and never did.</p>
            <p>Suppose you miss 10 calls in a typical week, five would have become bookings, and each first visit brings in $100.</p>
            <figure>
              <Image src="/images/blog/ai-receptionist-for-small-business/missed-calls-cost-small-business.webp"
                alt="Ringing desk phone at an empty reception desk with coins drifting away" width={800} height={600} />
              <figcaption>A customer who reaches voicemail may book with another business before you call back.</figcaption>
            </figure>
            <p>That works out to <strong>$500 per week, or $26,000 in potential first-visit revenue over 52 similar weeks</strong>. Use your own booking rate, average first-visit value, and number of working weeks to refine the estimate. To compare the result with the cost of an answering service, use the amount you keep after the direct costs of each appointment.</p>
            <p>Look at when the calls come in, too. If most pile up during lunch or after closing, start by covering those hours. If calls go unanswered whenever staff are with customers, try forwarding calls that ring past a set number of seconds.</p>
          </section>
          <section className={styles.section} aria-labelledby="features">
            <h2 id="features">What Can an AI Receptionist Do?</h2>
            <p>Choose the jobs you want your AI receptionist to handle, then verify that the plan and integrations support them.</p>
            <figure>
              <Image src="/images/blog/ai-receptionist-for-small-business/ai-receptionist-core-features.webp"
                alt="Five icons representing call answering, appointment booking, FAQs, contact capture, and alerts" width={800} height={600} />
              <figcaption>Start with the phone tasks your team repeats most often.</figcaption>
            </figure>
            <ol>
              <li><strong>Answer calls during busy periods and after hours.</strong> Set when the assistant picks up and check how many simultaneous calls the plan supports.</li>
              <li><strong>Book, reschedule, and cancel appointments.</strong> Connect your calendar and define which services the assistant can book, how long each takes, and when it should ask a team member to help.</li>
              <li><strong>Answer routine questions.</strong> Give it approved answers about hours, parking, services, price ranges, and cancellation policies. Update those answers when your business changes.</li>
              <li><strong>Capture leads for follow-up.</strong> Collect the caller’s name, callback number, and reason for calling. Send the details to the inbox or customer relationship management system your team actually checks.</li>
              <li><strong>Transfer calls that need a person.</strong> Define who receives a transfer, when they’re available, and what the caller should hear if they don’t pick up.</li>
            </ol>
          </section>
          <section className={styles.section} aria-labelledby="comparison">
            <h2 id="comparison">AI Receptionist vs. Human Receptionist vs. Answering Service vs. Voicemail</h2>
            <p>Compare the options against the calls your business gets. A salon with frequent booking requests has different needs from a vet practice that receives urgent calls after closing.</p>
            <figure>
              <Image src="/images/blog/ai-receptionist-for-small-business/ai-vs-human-receptionist-comparison.webp"
                alt="Table comparing AI receptionists, in-house receptionists, live answering services, and voicemail across six call-handling criteria" width={800} height={600} />
              <figcaption>Compare coverage, booking, and how each option handles difficult calls. Features and fees vary by provider.</figcaption>
            </figure>
            <div className={styles.tableWrapper} tabIndex={0} role="region" aria-label="Phone coverage comparison">
              <table>
                <thead><tr><th scope="col">Option</th><th scope="col">Where it fits</th><th scope="col">What to check</th></tr></thead>
                <tbody>
                  <tr><th scope="row">AI receptionist</th><td>Routine questions, booking, and overflow calls</td><td>Calendar access, call limits, and what happens when a transfer fails</td></tr>
                  <tr><th scope="row">In-house receptionist</th><td>In-person service, sensitive conversations, and unusual requests</td><td>Coverage during breaks, absences, and after hours</td></tr>
                  <tr><th scope="row">Live answering service</th><td>Calls that need a person outside your staff’s hours</td><td>Whether the plan includes scheduling, transfers, and after-hours coverage</td></tr>
                  <tr><th scope="row">Voicemail</th><td>A fallback when a callback is acceptable</td><td>Who checks messages and how soon callers hear back</td></tr>
                </tbody>
              </table>
            </div>
            <p>A live answering service can sometimes book directly into your calendar. Ask whether that feature is included or billed separately. <a href="https://smith.ai/receptionists">Smith.ai’s live receptionist plans</a>.</p>
          </section>
          <section className={styles.section} aria-labelledby="use-cases">
            <h2 id="use-cases">AI Receptionist Use Cases by Industry</h2>
            <p>Your services, appointment lengths, and handoff rules determine which calls the assistant can handle.</p>
            <figure>
              <Image src="/images/blog/ai-receptionist-for-small-business/ai-receptionist-dental-vet-grooming-salon.webp"
                alt="Four panels showing a dental chair, a cat on a veterinary exam table, a dog on a grooming table, and a salon chair" width={800} height={600} />
              <figcaption>A routine booking looks different at a dental clinic, vet practice, groomer, and salon.</figcaption>
            </figure>
            <h3>Dental clinics</h3>
            <p>Let callers book routine checkups and cleanings if your scheduling system can reserve the right chair, clinician, and appointment length. Route calls about tooth pain or recent treatment according to instructions approved by your practice.</p>
            <h3>Veterinary practices</h3>
            <p>Use the assistant to schedule routine wellness visits and answer questions about hours or location. For urgent concerns, give it clinic-approved wording and a clear route to the on-call team or the practice’s designated after-hours service.</p>
            <h3>Pet grooming studios</h3>
            <p>Ask about breed, size, coat condition, and the requested service before offering a slot. A full groom for a doodle may take longer than a bath for a short-haired dog. Send unusual requests to a groomer before confirming the appointment.</p>
            <h3>Salons and spas</h3>
            <p>Set up booking rules by stylist, service, and appointment length. The assistant can book a standard trim, while a color correction may need a consultation first. If you send confirmations, include the service, time, location, and rescheduling instructions.</p>
          </section>
          <section className={styles.section} aria-labelledby="cost">
            <h2 id="cost">How Much Does an AI Receptionist Cost?</h2>
            <p>Look at the price for a typical month and a busy one. Some plans include a set number of calls and charge for additional calls. Others bill by the number of distinct callers served. Custom setup, integrations, or live-agent coverage may have separate fees. <a href="https://smith.ai/ai-receptionist">Smith.ai plans</a>, <a href="https://www.goodcall.com/pricing">Goodcall pricing</a>.</p>
            <p>For a simple break-even check, divide the total monthly cost by what you earn from a completed appointment after direct costs. If the tool costs $150 a month and you keep $50 per appointment, it needs to help you complete <strong>three extra appointments per month</strong> to cover that cost. Track completed appointments so cancellations and no-shows don’t inflate the result.</p>
          </section>
          <section className={styles.section} aria-labelledby="choose-a-provider">
            <h2 id="choose-a-provider">How to Choose an AI Receptionist Provider</h2>
            <ol>
              <li><strong>Call the demo yourself.</strong> Say an unfamiliar name, interrupt mid-sentence, or change the requested date. See whether the assistant confirms important details before proceeding.</li>
              <li><strong>Test a real booking workflow.</strong> Confirm it can book, move, and cancel the appointment types you want to automate in the calendar your team uses.</li>
              <li><strong>Try a failed transfer.</strong> Call after hours and let the receiving phone ring out. Check what the caller hears, what gets recorded, and who receives the alert.</li>
              <li><strong>Check how it handles uncertainty.</strong> Ask something outside the information you supplied. The assistant should ask a follow-up question, take a message, or offer a handoff.</li>
              <li><strong>Ask about call data.</strong> Find out what gets recorded, who can access it, how long it stays on file, and whether you can disable recording or delete records.</li>
              <li><strong>Confirm who can make changes.</strong> Find out how to update holiday hours, prices, and routing rules, and how quickly those changes take effect.</li>
            </ol>
          </section>
          <section className={styles.section} aria-labelledby="staff-support">
            <h2 id="staff-support">Where an AI Receptionist Needs Staff Support</h2>
            <p>A caller disputing a bill, raising a sensitive concern, or asking for an exception may need a team member who can listen and make a decision. Background noise and poor connections can also cause booking errors. Have the assistant confirm names, callback numbers, and appointment times, and give callers an easy way to reach a person.</p>
            <p>Outdated business information creates avoidable errors. Assign someone to update your hours, services, and pricing, and give staff a way to flag incorrect answers when they review calls.</p>
          </section>
          <section className={styles.section} aria-labelledby="setup">
            <h2 id="setup">How to Set Up an AI Receptionist</h2>
            <figure>
              <Image src="/images/blog/ai-receptionist-for-small-business/how-to-set-up-ai-receptionist-steps.webp"
                alt="Six setup steps covering a call audit, common questions, escalation rules, system connections, testing, and launch review" width={800} height={600} />
              <figcaption>Audit your calls, test the setup, and review the first week before expanding coverage.</figcaption>
            </figure>
            <ol>
              <li><strong>Audit one week of calls.</strong> Record when calls go unanswered and why people usually call.</li>
              <li><strong>Write down common questions.</strong> Start with your ten most frequent questions and the answers your team already gives.</li>
              <li><strong>Set handoff rules.</strong> Pick which calls need a person, where they go, and what happens when nobody is available.</li>
              <li><strong>Connect your tools.</strong> Set up call forwarding, calendar access, and messages or customer records as needed.</li>
              <li><strong>Test before launch.</strong> Have staff try a routine booking, a cancellation, an unclear request, and a transfer that goes unanswered.</li>
              <li><strong>Go live and review.</strong> Start with after-hours or overflow calls. In the first week, check whether bookings landed in the right calendar slots, callers got accurate answers, and staff received the follow-ups they needed.</li>
            </ol>
          </section>
          <section className={styles.section} aria-labelledby="faq">
            <h2 id="faq">Frequently Asked Questions</h2>
            <h3>Will callers know they’re talking to AI?</h3>
            <p>That depends on your greeting and how the service is configured. A simple introduction such as “I’m the virtual receptionist for Oak Street Dental” tells callers what to expect.</p>
            <h3>Can it handle more than one call at a time?</h3>
            <p>Many plans support simultaneous calls. Ask about the plan’s limit and what the caller hears if you reach it.</p>
            <h3>What happens during an urgent call?</h3>
            <p>The assistant follows the routing instructions you configured. For example, it might transfer the call to an on-call staff member or give callers the after-hours contact your business has approved. Test both the transfer and the fallback.</p>
            <h3>Will it replace my receptionist?</h3>
            <p>It can take over some of the phone work, especially routine questions, bookings, and overflow. An in-house receptionist can continue handling in-person service and calls that need judgment or discretion.</p>
            <h3>Can it book into my existing calendar?</h3>
            <p>Yes, if your provider supports your calendar or booking system and has permission to write to it. Test that a booking shows up with the correct staff member, duration, and appointment type.</p>
            <h3>Is it suitable for a one-person business?</h3>
            <p>It can help if you often miss calls while working with customers. Start with missed-call or after-hours coverage and measure how many bookings or follow-ups it generates.</p>
            <h3>How long does setup take?</h3>
            <p>It depends on what you automate. Basic answering and message-taking involve fewer steps than syncing multiple calendars, setting appointment rules, and testing staff transfers.</p>
          </section>
        </div>
      </div>
      <footer className={styles.more}>
        <div className={styles.moreHeading}>
          <h2>Continue reading</h2>
          <Link href="/blog">All articles &rarr;</Link>
        </div>
        <Link className={styles.related} href="/blog/welcome-to-as-scale">
          <span>Inside AS Scale</span>
          <strong>Welcome to AS Scale</strong>
          <span>Read article &rarr;</span>
        </Link>
        <div className={styles.contact}>
          <div>
            <h2>Need help covering your business calls?</h2>
            <p>Talk with AS Scale about your call volume, booking process, and staff handoffs.</p>
          </div>
          <Link href="/book-a-call">Book a call &rarr;</Link>
        </div>
      </footer>
    </article>
  )
}
