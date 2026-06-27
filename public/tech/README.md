# Drop tech-stack logo images here

The Techstack ball-pit loads logos from this folder via Three.js TextureLoader.
Add PNG files (square, transparent background, ~200×200 px) with these exact names:

| Filename          | Technology     |
|-------------------|----------------|
| python.png        | Python         |
| pytorch.png       | PyTorch        |
| tensorflow.png    | TensorFlow     |
| react.png         | React          |
| node.png          | Node.js        |
| fastapi.png       | FastAPI        |
| typescript.png    | TypeScript     |
| javascript.png    | JavaScript     |
| langchain.png     | LangChain      |
| huggingface.png   | Hugging Face   |
| docker.png        | Docker         |
| kubernetes.png    | Kubernetes     |
| aws.png           | AWS            |
| postgres.png      | PostgreSQL     |
| git.png           | Git            |

Until a file is present the ball shows a themed label as fallback.
To add / remove technologies edit `src/i18n/index.ts` → `TECH_ITEMS`.
