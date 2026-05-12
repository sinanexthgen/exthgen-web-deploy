export const staticBlogs = [
  {
    id: 1,
    blogTitle:
      "The Rise of Agentic AI: How Autonomous Agents Are Transforming Software Development",
    blogDescription:
      "AI agents are no longer science fiction. From writing code to managing entire workflows, autonomous AI systems are reshaping how software gets built — and what it means to be a developer in 2025.",
    Author: "Shaheed PM",
    createdAt: "2026-05-12T00:00:00.000Z",
    blogCoverImage: {
      url: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?auto=format&fit=crop&w=800&q=80",
    },
    blogContent: [
      {
        type: "paragraph",
        children: [
          {
            text: "The software industry is undergoing a seismic shift. What started as chatbots and code autocompletion has evolved into something far more transformative: AI agents that can autonomously plan, execute, and iterate on complex software engineering tasks.",
          },
        ],
      },
      {
        type: "paragraph",
        children: [
          {
            text: "In 2025, agentic AI systems like Claude, GPT-4o, and Gemini Ultra are being deployed not just to answer questions, but to run end-to-end engineering workflows. They read codebases, write pull requests, run tests, fix failing builds, and even manage deployments — all with minimal human oversight.",
          },
        ],
      },
      {
        type: "paragraph",
        children: [{ text: "What Makes an AI Agent Different?", bold: true }],
      },
      {
        type: "paragraph",
        children: [
          {
            text: "Unlike a simple language model that responds to a single prompt, an agent operates in a loop: perceive → think → act → observe. It uses tools — web search, code execution, file reading, API calls — to interact with the world and complete multi-step tasks.",
          },
        ],
      },
      {
        type: "paragraph",
        children: [
          {
            text: "Frameworks like LangChain, AutoGen, and Anthropic's Claude Agent SDK have made it easier than ever to build these systems. Developers now compose agents with memory, tool use, and the ability to spawn sub-agents for parallel workstreams.",
          },
        ],
      },
      {
        type: "paragraph",
        children: [{ text: "Real-World Impact", bold: true }],
      },
      {
        type: "paragraph",
        children: [
          {
            text: "Companies like Cognition (Devin), GitLab, and GitHub (Copilot Workspace) have shipped agentic coding tools that handle entire feature requests. In internal benchmarks, these systems resolve 13–20% of real GitHub issues without human intervention — a number growing month over month.",
          },
        ],
      },
      {
        type: "paragraph",
        children: [
          {
            text: "At Exthgen, we've integrated agentic workflows into our development pipeline. The result? Faster iteration cycles, fewer repetitive tasks, and developers who spend more time on architecture and creativity rather than boilerplate.",
          },
        ],
      },
      {
        type: "paragraph",
        children: [{ text: "What This Means for Developers", bold: true }],
      },
      {
        type: "paragraph",
        children: [
          {
            text: "The role of a software engineer is shifting. The most valuable skill is no longer writing code from scratch — it's knowing how to direct, review, and collaborate with AI systems effectively. Prompt engineering, system design, and critical evaluation of AI output are becoming core competencies.",
          },
        ],
      },
      {
        type: "paragraph",
        children: [
          {
            text: "The developers who thrive in this new era will be those who embrace AI as a co-pilot, not a competitor. The future of software development is human-AI collaboration — and it's already here.",
          },
        ],
      },
    ],
  },
  {
    id: 2,
    blogTitle:
      "Edge Computing in 2025: Why Processing Data Closer to the Source Is a Game Changer",
    blogDescription:
      "As IoT devices multiply and real-time applications demand near-zero latency, edge computing has moved from concept to critical infrastructure. Here's why the smartest companies are pushing compute to the edge.",
    Author: "Arshak",
    createdAt: "2026-05-05T00:00:00.000Z",
    blogCoverImage: {
      url: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
    },
    blogContent: [
      {
        type: "paragraph",
        children: [
          {
            text: "The cloud was supposed to solve everything. Centralise your compute, scale on demand, pay for what you use. And for many workloads, it still does. But a new generation of applications — autonomous vehicles, AR/VR headsets, industrial robotics, smart cities — has exposed a fundamental limitation: latency.",
          },
        ],
      },
      {
        type: "paragraph",
        children: [
          {
            text: "When a self-driving car needs to react to an obstacle in 50 milliseconds, sending data to a cloud datacenter 500 miles away and waiting for a response isn't just slow — it's dangerous. This is where edge computing comes in.",
          },
        ],
      },
      {
        type: "paragraph",
        children: [{ text: "What Is Edge Computing?", bold: true }],
      },
      {
        type: "paragraph",
        children: [
          {
            text: "Edge computing moves data processing from centralised cloud servers to devices or servers physically close to where data is generated — the \"edge\" of the network. This could be a gateway device in a factory, a base station in a telecom network, or even the device itself (on-device inference).",
          },
        ],
      },
      {
        type: "paragraph",
        children: [
          {
            text: "The result: dramatically reduced latency (sub-5ms in many deployments), lower bandwidth costs, improved privacy (data stays local), and resilience against network outages.",
          },
        ],
      },
      {
        type: "paragraph",
        children: [{ text: "The Numbers Tell the Story", bold: true }],
      },
      {
        type: "paragraph",
        children: [
          {
            text: "The global edge computing market reached $87 billion in 2025, up from $53 billion in 2023. Major cloud providers — AWS (Wavelength, Outposts), Azure (Edge Zones), and Google (Distributed Cloud) — have all launched dedicated edge products, signalling where the industry is heading.",
          },
        ],
      },
      {
        type: "paragraph",
        children: [
          {
            text: "Meanwhile, semiconductor advances mean edge devices can now run large AI models locally. Qualcomm's Snapdragon X Elite and Apple's M4 chip can run 7B parameter language models at full speed without a cloud connection.",
          },
        ],
      },
      {
        type: "paragraph",
        children: [{ text: "Building for the Edge", bold: true }],
      },
      {
        type: "paragraph",
        children: [
          {
            text: "Edge-first architecture requires a different mindset. You need to think about data partitioning (what stays local vs. syncs to cloud), model compression (quantisation, pruning for smaller devices), and distributed consistency (handling intermittent connectivity).",
          },
        ],
      },
      {
        type: "paragraph",
        children: [
          {
            text: "Tools like TensorFlow Lite, ONNX Runtime, and WebAssembly are enabling developers to deploy sophisticated ML models on edge devices. Frameworks like KubeEdge extend Kubernetes to the edge, bringing familiar orchestration patterns to distributed deployments.",
          },
        ],
      },
      {
        type: "paragraph",
        children: [
          {
            text: "The edge isn't replacing the cloud — it's complementing it. The future is a hybrid: intelligent edge nodes handling time-critical, privacy-sensitive tasks, with cloud backends managing large-scale analytics and model training.",
          },
        ],
      },
    ],
  },
  {
    id: 3,
    blogTitle:
      "From RAG to Reality: Building Production-Ready AI Applications with Retrieval-Augmented Generation",
    blogDescription:
      "RAG has become the dominant architecture for grounding LLMs in real-world data. But moving from a proof-of-concept to a production system exposes a whole new set of challenges. Here's what we've learned.",
    Author: "Dilshad",
    createdAt: "2026-04-28T00:00:00.000Z",
    blogCoverImage: {
      url: "https://res.cloudinary.com/dbedyofgn/image/upload/v1778571454/Artificial_Intelligence_Conference_Intelligent_Smart_Product_Launch_PowerPoint_Template_Google_Slide_and_PowerPoint_Template_Intelligent_Smart_Product_Launch_Ai_Slide_Theme_jebjq7.jpg",
    },
    blogContent: [
      {
        type: "paragraph",
        children: [
          {
            text: "Retrieval-Augmented Generation — or RAG — has emerged as the go-to solution for one of AI's biggest practical problems: how do you get an LLM to reliably answer questions about your own data without hallucinating?",
          },
        ],
      },
      {
        type: "paragraph",
        children: [
          {
            text: "The basic idea is elegant: instead of baking all knowledge into model weights (expensive, static), you retrieve relevant context at inference time and inject it into the prompt. The model then synthesises an answer grounded in that context.",
          },
        ],
      },
      {
        type: "paragraph",
        children: [{ text: "Why RAG Works", bold: true }],
      },
      {
        type: "paragraph",
        children: [
          {
            text: "Fine-tuning a model on your proprietary data is expensive, requires ML expertise, and produces a static snapshot that grows stale quickly. RAG, by contrast, is dynamic — update your knowledge base and the model's answers improve immediately without retraining.",
          },
        ],
      },
      {
        type: "paragraph",
        children: [
          {
            text: "It also dramatically reduces hallucination on domain-specific questions. When the model can see the relevant source document in its context window, it has far less reason to fabricate information.",
          },
        ],
      },
      {
        type: "paragraph",
        children: [{ text: "The Production Gap", bold: true }],
      },
      {
        type: "paragraph",
        children: [
          {
            text: "The challenge is that a RAG demo takes an afternoon to build, but a production RAG system takes months to get right. The gaps are real:",
          },
        ],
      },
      {
        type: "list",
        format: "unordered",
        children: [
          {
            children: [
              {
                text: "Chunking strategy: How you split documents drastically affects retrieval quality. Fixed-size chunks miss context; semantic chunking is slower but more accurate.",
              },
            ],
          },
          {
            children: [
              {
                text: "Embedding model choice: Different models excel at different domains. A general-purpose embedding model may fail on technical jargon.",
              },
            ],
          },
          {
            children: [
              {
                text: "Hybrid search: Pure vector search misses keyword-critical queries. Combining BM25 with semantic search outperforms either alone.",
              },
            ],
          },
          {
            children: [
              {
                text: "Re-ranking: Retrieved chunks need to be re-scored for relevance before being sent to the LLM. Cross-encoder re-rankers dramatically improve precision.",
              },
            ],
          },
          {
            children: [
              {
                text: "Context window management: Stuffing too many chunks degrades performance. Smart selection and compression strategies are essential.",
              },
            ],
          },
        ],
      },
      {
        type: "paragraph",
        children: [{ text: "What We Use at Exthgen", bold: true }],
      },
      {
        type: "paragraph",
        children: [
          {
            text: "Our production RAG stack: pgvector for vector storage (stays within our existing Postgres infrastructure), Cohere's embed-v3 for embeddings, reciprocal rank fusion for hybrid search, and Claude Sonnet for generation. Evaluation is done with RAGAS — automated metrics for answer faithfulness, context precision, and recall.",
          },
        ],
      },
      {
        type: "paragraph",
        children: [
          {
            text: "The single biggest ROI improvement was adding an evaluation loop. Running RAGAS on a curated test set after every retrieval parameter change went from guesswork to data-driven iteration.",
          },
        ],
      },
      {
        type: "paragraph",
        children: [
          {
            text: "RAG isn't magic, but done right, it's one of the most powerful tools for deploying AI in enterprise contexts. The key is treating it as a system, not a single model call.",
          },
        ],
      },
    ],
  },
];
