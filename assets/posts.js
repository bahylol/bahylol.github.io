// Blog posts. Newest can be added anywhere — the homepage sorts by date.
const posts = [
  {
    slug: "dummy-post-one",
    cover: "assets/images/dummy-cover-1.svg",
    title: "Dummy Post: Testing the Layout",
    date: "2026-12-15",
    excerpt: "A placeholder post for testing the homepage layout, right sidebar stats, table of contents, and archive scrolling.",
    content: [
      { type: "p", text: "This is a dummy post used for testing the blog layout. It has a few sections so the table of contents is generated properly." },
      { type: "h2", text: "First Section" },
      { type: "p", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. This paragraph exists only so the layout has enough content to scroll and test the reading experience." },
      { type: "ul", items: ["Dummy bullet one", "Dummy bullet two", "Dummy bullet three"] },
      { type: "h2", text: "Second Section" },
      { type: "p", text: "Curabitur pretium tincidunt lacus. Nullam eu ante vel est convallis dignissim. Fusce suscipit, ante id accumsan tempus, nisl nunc tempus quam, eu dictum sem velit a purus." },
      { type: "p", text: "Clicking this post in the homepage archive should scroll smoothly to its card above." },
      { type: "h2", text: "Third Section" },
      { type: "p", text: "That's all for this test post. Replace or remove it whenever real content is ready." }
    ]
  },
  {
    slug: "dummy-post-two",
    cover: "assets/images/dummy-cover-2.svg",
    title: "Another Dummy Post: Scroll Targets",
    date: "2026-11-02",
    excerpt: "A second dummy post to test multiple entries in the archive timeline, stats calculation, and smooth scrolling.",
    content: [
      { type: "p", text: "This is the second dummy post. It helps verify how multiple posts look on the homepage and in the archive timeline." },
      { type: "h2", text: "Why This Post Exists" },
      { type: "p", text: "With more than one post, the archive timeline groups entries under the year and each item scrolls to its matching card on the homepage." },
      { type: "h2", text: "Things to Test" },
      { type: "ul", items: ["Archive timeline with multiple entries", "Word count and reading time stats", "Smooth scrolling to cards"] },
      { type: "h2", text: "Final Notes" },
      { type: "p", text: "Delete both dummy posts from assets/posts.js once you've finished testing." }
    ]
  },
  {
    slug: "htb-coae-review",
    cover: "assets/images/htb-coae-cover.png",
    title: "Certified Offensive AI Expert (HTB COAE) - Review",
    date: "2026-07-22",
    excerpt: "A full review of Hack The Box's Certified Offensive AI Expert (COAE): the 12-module AI Red Teamer Job Path, the 7-day practical exam, free labs, and study tips.",
    content: [
      { type: "h2", text: "Overview" },
      {
        type: "p",
        text: "The rapid integration of machine learning and large language models at an unprecedented scale made the attack surface expand faster than most security teams can adapt, making AI systems the next critical attack vector for threat actors. The HTB COAE is designed to meet this urgent need to test these systems by training cybersecurity professionals to assess, exploit, and secure AI systems, giving them the skills to manipulate model behaviors, develop AI-specific red teaming strategies, and perform offensive security testing against AI-driven applications."
      },
      {
        type: "p",
        text: "Traditional vulnerabilities become more dangerous when an AI component sits in the middle of applications, fundamentally altering the threat model as tools and agents change how data flows and outputs are mishandled, so specialized AI security expertise has become essential for any red teamer."
      },
      {
        type: "p",
        text: "The Hack The Box Certified Offensive AI Expert (HTB COAE) launched on April 2, 2026, was developed by Hack The Box in collaboration with Google and aligned with Google's Secure AI Framework (SAIF). It provides a broad view of AI security that extends far beyond basic prompt injection, diving deep into how AI systems are architected, how data flows through them, where models sit inside applications, how AI output can be mishandled, how tools and agents fundamentally alter the threat model, and how traditional vulnerabilities become more dangerous when an AI component sits in the middle."
      },
      {
        type: "p",
        text: "The exam is a seven-day practical assessment paired with a professional grade report, requiring candidates to conduct a full-scale AI offensive assessment in a simulated corporate environment. The certification holds lifetime validity under HTB's standard policy. The standalone exam is priced at $210 for two attempts, or approximately $490 through the Silver Annual subscription, which grants full Academy access to the required modules plus an exam voucher."
      },

      { type: "h2", text: "Job Path Content and Other Resources" },
      {
        type: "p",
        text: "For me, the main resource I studied from was the AI Red Teamer Job Path, split into 12 lengthy modules. This path completely transformed my perspective on AI/ML security. It starts with building intuition around how AI systems work, then dives deep into advanced topics that are not covered in a lot of other materials online such as data attacks and adversarial machine learning."
      },
      {
        type: "p",
        text: "The course includes math and ML theory that many other \"AI security\" courses would probably skip because it is hard to teach, and you should expect to hit walls. I used Gemini and Kimi (feel free to use whatever AI you are comfortable with) to explain unfamiliar mathematical notation, ML concepts, and build the intuition needed to really understand these attacks."
      },
      {
        type: "p",
        text: "The struggle pays off. You leave with a deep understanding of not only how to exploit AI systems, but why these vulnerabilities exist and how to remediate them, making the course a total no-brainer for its cost."
      },
      {
        type: "p",
        text: "The first module was quite lengthy and mostly theoretical. It covered a lot of AI-related topics in depth and the math behind them. You can think of this module as a mix of data science, probability, and a basic AI course all together (if you struggle with this module you can check Andrew Ng's ML course, and for the math part The Organic Chemistry Tutor on YouTube will help a lot). The second module complements it as it is all practical — you get to develop four different models from scratch so you get to apply the knowledge that you gained from the first module."
      },
      {
        type: "p",
        text: "The third module is pretty short. It covers an overview of common security vulnerabilities in AI/ML systems and the types of attacks that can be launched against their components. It also gives an overview of ML OWASP Top 10, LLM OWASP Top 10, and the Google SAIF framework. It is mostly theoretical, but it also includes some fun labs."
      },
      {
        type: "p",
        text: "Module 4 is where the fun begins. It starts with a theoretical introduction to prompt engineering and prompt injection, then goes deep into system prompt leakage, direct and indirect prompt injection, jailbreaking, and more, with plenty of labs for practice."
      },
      {
        type: "p",
        text: "Module 5 discusses Insecure Output Handling, XSS, SQLi, RCE, and function calling. Think of this module as the intersection between classic web attacks and modern AI attacks. It also covers security issues resulting from LLM hallucinations and LLM abuse attacks, but from a theoretical standpoint only."
      },
      {
        type: "p",
        text: "Module 6 shifts the focus to attacking AI data during the collection, storage, processing, or feedback phases, instead of attacking the model once it is already deployed. I would say this module is the first major blocker in the path, as it requires a very strong machine learning background to understand fully. It covers data poisoning, feature attacks, Trojan attacks, and tensor steganography."
      },
      {
        type: "p",
        text: "Module 7 again shifts the focus to attacking application and system components. This module mainly covers attacks on the components that LLM models interact with and the systems on which these models are built. It includes model theft, DoS attacks, and attacks on MCPs."
      },
      {
        type: "p",
        text: "Modules 8, 9, and 10 dive deep into AI evasion attacks. These modules represent the second major blocker in this path, as they require a deep understanding of how models are trained and the vulnerabilities that might arise as a result. They cover topics such as the GoodWords attack, Fast Gradient Sign Method (FGSM), DeepFool, ElasticNet Attack (EAD), and Jacobian-based Saliency Map Attack (JSMA). The material goes in depth on how these attacks work, so get ready for some heavy math, machine learning theory, and practical work."
      },
      {
        type: "p",
        text: "Module 11 discusses AI privacy, focusing on topics such as Membership Inference Attacks (MIAs), shadow models, DP-SGD (Differentially Private Stochastic Gradient Descent), and PATE (Private Aggregation of Teacher Ensembles). This module was pretty fun since it focused on the defensive side, giving me a better understanding of the attacks I studied in the previous modules and how they can be mitigated."
      },
      {
        type: "p",
        text: "The last module focuses on the defenses/mitigations. It covers topics such as guardrails, adversarial training, and adversarial tuning. This module kind of wraps everything together from the defensive side, giving a wrapped-up view of the attack landscape for AI systems."
      },
      {
        type: "p",
        text: "Overall, the content is very well-organized, detailed, and covers a wide range of topics. However, I think subjects like Exploiting RAG Pipelines, Attacking Multi-Agent Systems, and A2A Protocols should be included, or at least studied independently. This would make the OSAI content complement the HTB COAE rather than compete with it."
      },
      { type: "p", text: "**Free Practice Labs:**" },
      {
        type: "ul",
        items: [
          "[PortSwigger Web LLM Attacks Labs](https://portswigger.net/web-security/all-labs#web-llm-attacks)",
          "[TryHackMe — BankGPT](https://tryhackme.com/room/bankgpt)",
          "[Hack The Box — Prometheon](https://app.hackthebox.com/challenges/Prometheon)",
          "[HackAI Mock](https://hackai.mock.secops.group/)",
          "[Gandalf by Lakera](https://gandalf.lakera.ai/baseline)",
          "[OWASP FinBot CTF](https://owasp-finbot-ctf.org/)",
          "[CrowdStrike AI Unlocked](https://www.crowdstrike.com/en-us/platform/falcon-aidr-ai-detection-and-response/ai-unlocked/)",
          "[Prompt Airlines](https://promptairlines.com/)",
          "[PromptTrace](https://prompttrace.airedlab.com/)"
        ]
      },

      { type: "h2", text: "Exam" },
      {
        type: "p",
        text: "The exam covers all the topics discussed in the job path. Overall pretty fun and a bit challenging, but its difficulty was in line with the materials discussed in the job path. Overall, it took me two days to achieve a passing grade and another two days to write the report. I was initially concerned about the reporting aspect since I had never written an AI pentest report before, but Hack The Box (HTB) provides a helpful template you can use."
      },
      {
        type: "p",
        text: "Because the exam environment is quite large, you will need some time to understand how the systems work, how data flows, and how the systems interact with one another. Unfortunately, the environment wasn't perfect; I wasted five hours trying to get a flag, only to realize a service was down. After restarting the lab, it took me just 20 minutes to get it."
      },

      { type: "h2", text: "Tips" },
      {
        type: "p",
        text: "Some tips I learned along the way while studying were to take loads of notes and save code snippets that you used during the career path. Also, for the AI evasion part, it is very hard, so try to spend more time on it or go through it twice to understand it fully. Use Google Colab for running Python code and to train or attack models; it's fast, and the free computing limit will probably be sufficient for studying and the exam."
      },
      {
        type: "p",
        text: "Speaking of the exam, I would recommend taking your time to understand the exam environment. It took me a while to get my first flag, but after that, it all connected and was relatively easy. Also, another tip is to send each prompt multiple times because of the probabilistic nature of LLMs. Lastly, when in doubt, over-document. It is better to be safe than sorry."
      },
      {
        type: "p",
        text: "And finally, after 19 days of waiting…."
      },
      {
        type: "image",
        src: "assets/images/htb-coae-result.webp",
        alt: "HTB Certified Offensive AI Expert certificate awarded to Bahy Salama, dated 22 Jul 2026"
      }
    ]
  }
];
