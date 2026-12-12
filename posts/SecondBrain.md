# Second Brain Ecosystem Map

## Session Notes

### 목적

이 문서는 다음 질문을 중심으로 Second Brain과 지식 축적의 관계를 정리한다.

- 탐색 질문
  - Second Brain이란 무엇인가?
  - LLM Wiki는 Second Brain과 어떤 관계인가?
  - Agent Memory는 왜 연구되는가?
  - Knowledge Management는 왜 개인을 넘어 조직으로 확장되는가?
  - 현재 AI 커뮤니티는 무엇을 만들고 있는가?

## 핵심 질문

> 인간의 지식, 경험, 판단은 어떻게 시간에 따라 축적될 수 있는가?

대부분의 개념은 결국 이 질문에 답하려고 한다.

### 전체 지형도

```mermaid
mindmap
  root((Knowledge Accumulation))

    Personal
      PKM
      Second Brain
      Zettelkasten
      PARA

    Organizational
      Knowledge Management
      Organizational Memory
      Collective Intelligence

    AI
      Agent Memory
      LLM Wiki
      GraphRAG
      Knowledge Graph

    Cognitive Science
      Working Memory
      Semantic Memory
      Episodic Memory
      Procedural Memory
```

## Domain 1. Second Brain

### 정의

기술이 아니라 철학.

핵심 질문:

> 내가 배운 것을 어떻게 잃지 않을 것인가?

### 핵심 아이디어

- Tiago Forte의 접근
  - Building a Second Brain ([출판사](https://www.simonandschuster.com/books/Building-a-Second-Brain/Tiago-Forte/9781982167387), [Google Books](https://books.google.com/books/about/Building_a_Second_Brain.html?id=y7W7zgEACAAJ))
  - PARA Method

### 중요한 특징

- 저장하는 것
  - 정보
- 저장 이상의 것
  - 경험
  - 실수
  - 관찰
  - 의사결정

### 통찰

Second Brain은 단순히 기억하기 위한 시스템이 아니라, 지식을 자산으로 바꾸는 시스템에 가깝다.

## Domain 2. Knowledge Management

### 문제 정의

- 중심 질문
  - 개인의 Second Brain: "나는 무엇을 기억해야 하는가?"
  - 조직의 Knowledge Management: "조직은 무엇을 잊지 말아야 하는가?"

### Personal vs Organization

- Personal
  - 성장
  - 학습
  - 생산성
  - 창의성
- Organization
  - 지속성
  - 재사용
  - 전수
  - 조직 기억

### 가장 중요한 개념

- Tacit Knowledge (암묵지)
  - 설계 감각
  - 장애 대응 경험
  - 리뷰 능력
- Explicit Knowledge (명시지)
  - 문서
  - 위키
  - 가이드
  - ADR

### 중요한 변환

```mermaid
flowchart LR

A[Tacit Knowledge]

B[Second Brain]

C[Explicit Knowledge]

D[Organization Memory]

E[Collective Intelligence]

A --> B
B --> C
C --> D
D --> E
```

### 이번 세션 최대 통찰

- Resume, Technical Writing, ADR, Design Document, Postmortem
  - 모두 Tacit Knowledge를 Explicit Knowledge로 변환하는 과정이다.

## Domain 3. LLM Wiki

### 등장 배경

- 기존 방식
  - 문서를 검색해 답변을 찾는다.
- LLM Wiki
  - 문서를 정리해 위키에 반영하고 지속적으로 유지보수한다.

### Karpathy LLM Wiki

- 핵심 아이디어
  - Compile Once
  - Reuse Many
  - 참고 자료
    - [LLM Wiki 개념 정리](https://businessdatasolutions.github.io/ai-wiki/concepts/llm-wiki)
    - [Karpathy 패턴과 설정 프롬프트](https://ivgraph.com/journal/what-is-an-llm-wiki/)
    - [LLM Wiki 해설](https://mindly-ai.com/methods/llm-wiki)

### 구조

```mermaid
flowchart TD

A[Raw Sources]

B[Wiki]

C[Schema]

A --> B

C --> B

B --> Questions

B --> Summaries

B --> Knowledge Assets
```

### 핵심 질문

> 지식을 매번 재발견해야 하는가?

## Domain 4. Knowledge Graph

### 문제 정의

문서만 저장해서는 충분하지 않고, 문서와 개념 사이의 관계도 저장해야 한다.

### 예시

- 개별 개념만 나열하는 것보다 관계를 표현하는 것이 중요하다.
  - Agent는 Tool을 사용한다.
  - MCP는 Tool을 지원한다.
  - SDK는 MCP를 구현한다.

### GraphRAG

- GraphRAG (Microsoft Research)
  - Entity Extraction
  - Relationship Extraction
  - Community Summary
  - 참고 자료
    - [GraphRAG 공식 문서](https://microsoft.github.io/graphrag/)
    - [Microsoft Research 소개](https://www.microsoft.com/en-us/research/blog/graphrag-unlocking-llm-discovery-on-narrative-private-data/)

### 시각화

```mermaid
graph LR

Agent --> Tool

Tool --> MCP

SDK --> MCP

GraphRAG --> KnowledgeGraph
```

## Domain 5. Agent Memory

### 문제 정의

- 질문: LLM은 기억하는가?
  - 답: 부분적으로만.

### Memory 연구 흐름

- ReAct ([논문](https://arxiv.org/abs/2210.03629), [PDF](https://arxiv.org/pdf/2210.03629))
  - Reasoning
  - Acting
  - Observation
- Generative Agents ([논문](https://arxiv.org/abs/2304.03442), [해설](https://intuitivepapers.ai/generative-agents-interactive-simulacra-of-human/))
  - Memory
  - Reflection
  - Planning
- MemGPT ([논문](https://arxiv.org/abs/2310.08560), [PDF](https://arxiv.org/pdf/2310.08560))
  - Virtual Memory
  - Hierarchical Memory
- Voyager ([논문](https://arxiv.org/abs/2305.16291v2), [PDF](https://arxiv.org/pdf/2305.16291))
  - Skill Library
  - Lifelong Learning

### 연구 흐름

```mermaid
timeline
    title Agent Memory

    2022 : ReAct

    2023 : Generative Agents

    2023 : MemoryBank

    2023 : Voyager

    2023-2024 : MemGPT

    2024 : Memory Survey

    2026 : LLM Agent Memory Survey
```

## Domain 6. Tool Landscape

### PKM

- Obsidian ([PKM Wiki](https://pkm-wiki.knowii.net/obsidian), [사용 가이드](https://www.oflight.co.jp/en/columns/obsidian-knowledge-management-guide-2026))
  - Markdown 기반
  - Link-centric
  - Plugin Ecosystem
  - Local-first
- Logseq ([공식 사이트](https://www.logseq.org/), [소개](https://continualai.dev/guide/logseq/))
  - Block-centric
  - Outliner
  - Graph 기반
- Anytype ([문서](https://doc.anytype.io/), [GitHub](https://github.com/AnyType-Objects/))
  - Object-centric
  - Personal Graph
  - 관계 중심 모델

### Research

- NotebookLM ([Google 소개](https://blog.google/innovation-and-ai/products/notebooklm/better-research-notebooklm/), [NotebookLM](https://notebook.google/))
  - Source-grounded AI
  - Research Companion

### LLM Wiki

- 관련 도구 및 패턴
  - Claude Code + Obsidian ([구현 참고](https://github.com/ScrapingArt/Karpathy-LLM-Wiki-Stack))
  - Codex + Wiki
  - SeekDB
  - Karpathy Pattern

### Knowledge Graph

- 도구
  - GraphRAG
  - Neo4j
  - Memgraph
  - FalkorDB

### Agent Memory

- 도구 및 연구
  - MemGPT
  - Letta
  - MemoryBank ([논문](https://arxiv.org/abs/2305.10250v3))
  - Open WebUI Memory ([문서](https://docs.openwebui.com/features/chat-conversations/memory/), [기능 설명](https://docs.openwebui.com/features/chat-conversations/memory.md))

## 최종 결론

Second Brain, Knowledge Management, LLM Wiki, Knowledge Graph, Agent Memory는 서로 경쟁하는 개념이 아니라 하나의 계보로 볼 수 있다.

```mermaid
flowchart LR

Experience

--> SecondBrain

--> KnowledgeAsset

--> OrganizationMemory

--> KnowledgeGraph

--> AgentMemory

--> CollectiveIntelligence
```

이 계보는 개인의 학습을 잊지 않으려는 문제에서 출발해, 조직이 기억을 유지할 수 있는가를 거쳐 AI도 기억할 수 있는가라는 질문으로 확장된다.
