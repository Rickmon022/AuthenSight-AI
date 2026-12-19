# Contributing to AuthenSight-AI

Thank you for your interest in contributing to **AuthenSight-AI**!

AuthenSight-AI is a deepfake detection project involving a React frontend, backend APIs, and Python-based machine learning inference.

Contributions across the frontend, backend, inference pipeline, testing, and documentation are welcome.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Ways to Contribute](#ways-to-contribute)
- [Getting Started](#getting-started)
- [Local Setup](#local-setup)
- [Development Guidelines](#development-guidelines)
- [Branching and Commit Guidelines](#branching-and-commit-guidelines)
- [Pull Request Process](#pull-request-process)
- [Issue Reporting](#issue-reporting)
- [Security](#security)
- [License](#license)

## Code of Conduct

Please keep all discussions, issues, and code reviews respectful and constructive.

Provide helpful feedback, respect different approaches, and focus discussions on improving the project.

## Ways to Contribute

You can contribute in several areas:

- **Frontend:** Improve the React interface, responsiveness, accessibility, and user experience.
- **Backend:** Improve API reliability, request validation, error handling, and performance.
- **Machine Learning:** Explore model evaluation, inference improvements, and alternative architectures.
- **Testing:** Add automated tests for API endpoints, input validation, and application behaviour.
- **Documentation:** Improve setup instructions, API documentation, and technical explanations.
- **Bug Fixes:** Resolve issues involving media uploads, inference failures, or unexpected application states.

For major changes, please open an issue first to discuss the proposed implementation.

## Getting Started

1. Fork the repository:

   https://github.com/shauryaa108/AuthenSight-AI

2. Clone your fork:

   ```bash
   git clone https://github.com/<your-username>/AuthenSight-AI.git
   cd AuthenSight-AI
   ```

3. Add the original repository as the upstream remote:

   ```bash
   git remote add upstream https://github.com/shauryaa108/AuthenSight-AI.git
   ```

4. Sync your local branch:

   ```bash
   git checkout main
   git pull upstream main
   ```

5. Create a new branch:

   ```bash
   git checkout -b feat/your-feature-name
   ```

## Local Setup

AuthenSight-AI contains separate frontend and backend components. Check the repository structure and existing dependency files before setting up each component.

### Python Inference Backend

1. Navigate to the Python backend directory.
2. Create and activate a virtual environment:

   ```bash
   python -m venv .venv
   ```

   Linux/macOS:

   ```bash
   source .venv/bin/activate
   ```

   Windows:

   ```powershell
   .venv\Scripts\activate
   ```

3. Install the dependencies:

   ```bash
   pip install -r requirements.txt
   ```

4. Configure the required environment variables.

### React Frontend

1. Navigate to the frontend directory.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server using the available npm script:

   ```bash
   npm run dev
   ```

### Development Hygiene

Please follow these practices:

- Keep real credentials, API keys, and tokens out of Git.
- Use `.env.example` for documenting required environment variables.
- Do not commit `.venv/`, `node_modules/`, or `__pycache__/`.
- Avoid committing large datasets or trained model weights unless explicitly required and managed appropriately.
- Do not upload private or sensitive media files.
- Keep API contracts and frontend expectations consistent when changing backend responses.

## Development Guidelines

### Frontend

- Keep components focused and reusable.
- Handle loading, success, and error states.
- Validate user input before submitting requests.
- Maintain consistent UI behaviour.

### Backend and APIs

- Validate incoming requests and uploaded media.
- Return meaningful HTTP status codes and error messages.
- Handle unsupported formats and inference failures gracefully.
- Avoid exposing internal errors or sensitive configuration details.

### Machine Learning and Inference

- Document any changes to model architecture or preprocessing.
- Preserve compatibility with the existing inference pipeline where possible.
- Evaluate proposed model improvements using measurable metrics.
- Consider inference latency and resource requirements alongside model performance.

## Branching and Commit Guidelines

Use descriptive branch names:

- `feat/<description>` — New features.
- `fix/<description>` — Bug fixes.
- `docs/<description>` — Documentation updates.
- `perf/<description>` — Performance improvements.
- `test/<description>` — Test-related changes.
- `refactor/<description>` — Code restructuring.

Use clear commit messages. Conventional Commits are preferred.

Examples:

```text
feat: add confidence score details to results
fix: handle unsupported media MIME types
docs: update inference API documentation
test: add upload validation tests
perf: optimize video frame processing
```

## Pull Request Process

Before submitting a pull request:

1. Keep changes focused on one logical improvement.
2. Test the affected frontend or backend components.
3. Check for formatting issues and unintended changes.
4. Sync your branch with upstream:

   ```bash
   git fetch upstream
   git rebase upstream/main
   ```

5. Push your branch:

   ```bash
   git push -u origin <your-branch-name>
   ```

6. Open a pull request targeting `shauryaa108/AuthenSight-AI:main`.

Every pull request should include:

- A summary of the changes.
- The motivation behind the changes.
- Related issue references (e.g., `Closes #7`).
- Tests performed and their results.
- Screenshots for frontend changes, where applicable.
- Relevant sample API responses or inference details when applicable.

Please address review feedback before requesting final approval.

## Issue Reporting

When reporting a bug or suggesting an enhancement, include:

- A descriptive title.
- A clear explanation of the problem or proposed change.
- Steps to reproduce the issue, where applicable.
- Expected versus actual behaviour.
- Relevant logs, screenshots, or error messages.
- Media format and file size for upload-related issues, without sharing private media.

Check existing issues before creating a new one.

## Security

Do not publish security vulnerabilities, exposed credentials, private model artifacts, or sensitive user information in public issues.

Contact the repository maintainer privately through GitHub to report security concerns.

## License

By contributing to AuthenSight-AI, you agree that your contributions will be licensed under the repository's existing license.
