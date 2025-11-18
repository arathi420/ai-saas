import { CreativeCommons } from "lucide-react";
import { useState } from "react";

export default function Dashboard() {
  const creations = [
    {
      title: "Generate a blog title for the keyword blog in the category Technology.",
      type: "blog-title",
      date: "2025-07-01",
      description:
        "Here are a few blog title options for a technology blog, playing with different angles: \n\n**General & Broad:** The Tech Blog: News, Reviews, and Insights • Technology Today: Your Daily Dose of Tech • The Future is Now: Exploring the World of Technology • Tech Talk: Unpacking the Latest Innovations \n\n**More Specific & Intriguing:** Decoding Tech: Making Sense of the Digital World • Beyond the Gadgets: The...",
    },
      {
      title: "Generate a blog title for the keyword blog in the category Technology.",
      type: "blog-title",
      date: "2025-07-01",
      description:
      "Straightforward:The Blog Blog: Everything You Need to Know About BloggingBlogging Insights: Tips, Tricks, and Trends Your Guide to the World of BloggingMore Creative:Beyond the Post: Exploring the Art of BloggingBlogosphere Unlocked: Navigating the World of Online Writing"
    },
      
    {
      title: "Generate a blog title for the keyword blog in the category Technology.",
      type: "blog-title",
      date: "2025-07-01",
      description:"  AI and Coding: A Symbiotic Partnership Reshaping the FutureArtificial intelligence (AI) and coding, once distinct disciplines, are now deeply intertwined, forging a powerful relationship that’s revolutionizing industries and accelerating innovation. For anyone seeking to navigate the future of technology, understanding this connection is crucial. At its core, AI is the ability of machines to perform tasks that normally require human intelligence; coding is the set of instructions programmers write to make those machines learn, reason, and act.How AI Uses CodeAI systems don’t magically appear — they’re built, trained, and deployed using code. Data preprocessing is a vital first step: raw datasets are often messy and unusable in their original form. Developers use programming languages like Python with libraries such as Pandas and NumPy to clean, transform, and format data into structures suitable for training. Next comes model development: frameworks like TensorFlow, PyTorch, and scikit-learn provide pre-built tools and abstractions that let coders design, train, and validate machine learning models efficiently.Once a model is trained, code is used to integrate it with applications and services, exposing its capabilities through APIs or embedding it into software products. Deployment and monitoring are ongoing processes requiring automation scripts, containerization (e.g., Docker), and orchestration tools (e.g., Kubernetes) to ensure models run reliably in production environments.The Role of Coders in AICoders are central to every phase of an AI project. They select appropriate architectures, tune hyperparameters, implement training loops, and write evaluation metrics to measure model performance. Beyond building models, developers also handle system design, data pipelines, and user-facing interfaces that make AI accessible and useful. As AI becomes more sophisticated, the role of developers shifts from writing repetitive boilerplate code to designing higher-level systems and responsibly deploying AI solutions.AI Tools that Help CodersAI isn’t just a consumer of code — it’s also a powerful assistant for coders. Tools such as GitHub Copilot and Tabnine use models trained on vast code repositories to suggest snippets, autocomplete lines, and even generate whole functions. These tools can speed development, reduce routine work, and help programmers explore unfamiliar APIs or patterns. Automated testing and static analysis tools powered by AI can detect bugs, security issues, and performance bottlenecks earlier in the development cycle, improving code quality and reducing time-to-production.Ethical, Maintenance, and Operational ConsiderationsAI systems are not static entities; they require continuous maintenance, monitoring, and retraining to remain accurate and effective. Data drift, biased inputs, or changing user behavior can degrade model performance over time, necessitating pipelines for continuous evaluation and updates. Additionally, ethical considerations—such as fairness, transparency, and privacy—must be embedded from the start. Coders need to implement logging, explainability features, and safeguards to ensure AI behaves responsibly and users’ data is protected.AI’s Impact on Software Development PracticesAI is reshaping software development by automating repetitive tasks and enabling developers to focus on complex, creative problems. With AI handling routine code generation and testing, teams can invest more time in system architecture, user experience, and solving domain-specific challenges. AI also enables new product categories—personalized learning systems, automated content generation, intelligent search—and drives faster innovation cycles.Future DirectionsAs models grow more capable and integration tools mature, collaboration between AI researchers and developers will become even more critical. Specialized roles—such as machine learning engineers, MLOps specialists, and AI ethicists—will be essential to bridge gaps between research prototypes and robust, scalable applications. The demand for professionals who understand both coding and AI fundamentals will continue to rise across industries.ConclusionAI and coding are no longer separate silos; they form a symbiotic partnership powering modern technology. Code turns data and models into usable systems, while AI tools amplify developer productivity and open new possibilities. For anyone entering the tech landscape, developing competence in both AI concepts and practical coding skills is the most effective path to creating impactful, responsible, and innovative solutions in the years ahead."
    },
    
  ];

  const [expandedIndex, setExpandedIndex] = useState(null);

  const toggleExpand = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Stat Cards */}
      <div className="flex gap-4 mb-6">
        <div className="flex items-center gap-3 bg-white p-4 rounded-lg shadow-md w-48">
          <div className="bg-blue-500 text-white p-2 rounded-md">✨</div>
          <div>
            <p className="text-sm text-gray-500">Total Creations</p>
            <p className="text-lg font-semibold">{creations.length}</p>
          </div>
        </div>
        <div className="flex items-center gap-3 bg-white p-4 rounded-lg shadow-md w-48">
          <div className="bg-pink-500 text-white p-2 rounded-md">💎</div>
          <div>
            <p className="text-sm text-gray-500">Active Plan</p>
            <p className="text-lg font-semibold">Premium</p>
          </div>
        </div>
      </div>

      {/* Recent Creations */}
      <h2 className="text-lg font-semibold mb-4">Recent Creations</h2>
      <div className="space-y-3">
        {creations.map((item, idx) => (
          <div
            key={idx}
            className="bg-white p-4 rounded-lg shadow-sm cursor-pointer"
            onClick={() => toggleExpand(idx)}
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="font-medium">{item.title}</p>
                <p className="text-sm text-gray-500 mb-2">
                  {item.type} - {new Date(item.date).toLocaleDateString()}
                </p>
              </div>
              <span className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-full h-fit">
                {item.type}
              </span>
            </div>

            {/* Expanded Description */}
            {expandedIndex === idx && item.description && (
              <p className="text-sm text-gray-700 mt-3 whitespace-pre-line">
                {item.description}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
