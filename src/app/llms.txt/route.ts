export const dynamic = "force-static";

export function GET() {
  return new Response(
    `# Superspace

> Superspace is a managed operational software platform for growing companies. It gives teams a clear view of what needs attention, the context to make decisions, and the controls to move work forward. Superspace works with each team to launch one workflow and adapt it as the business changes.

Superspace is for founders and operations leaders whose work spans people, records, and handoffs. When orders, jobs, or requests are spread across spreadsheets and disconnected tools, teams have to piece together what changed, who owns the next step, and what can happen next. Superspace brings that context and the work itself into one system configured around the way the business operates.

## The operator experience

- **See what needs attention.** The Inbox brings exceptions, approvals, and tasks to the people responsible, with links to the records behind them.
- **Make decisions in context.** A record workspace brings together its current stage, related people and records, available actions, and activity history.
- **Move work forward under business rules.** Actions such as assigning a driver or starting a production job follow the operation’s permissions and preconditions. Superspace checks those rules when the action runs and records what happened.

## Start with one workflow

Superspace maps the records, roles, rules, handoffs, and exceptions with the customer’s team, then configures the software and supports rollout. Superspace hosts and maintains the platform as the operation evolves. A workflow call is the starting point for discussing scope, availability, and commercial terms.

The same allocation problem can take different forms. A logistics team might assign drivers to confirmed orders, a manufacturer might schedule jobs on eligible machines, and a field service team might assign qualified crews to service requests. These are illustrative workflows. Resource Allocation, the first reusable capability, is in development, with manufacturing as the initial market.

## How the platform adapts

Each operation has a model of the records it manages, how those records relate, the stages they move through, and the actions people can take. Collections and record workspaces use those definitions. The shared runtime enforces organization data isolation, checks action permissions and preconditions on the server, and keeps an append-only activity history.

## Product status

The operational model, state engine, and shared runtime have been demonstrated in controlled logistics and manufacturing scenarios. Resource Allocation, capability packaging, and operational briefings are in development. Agent proposals are experimental. In the demonstrated design, an agent proposes a single action for a person to review and approve before execution. Live customer deployment, operator adoption, repeatable deployment economics, and AI execution under human oversight remain areas for validation.

## Official sources

- [Superspace](https://superspaceos.com/en): The value proposition, operator experience, and illustrative workflows.
- [Ontology](https://superspaceos.com/en/ontology): The objects, relationships, rules, and capabilities that model a business.
- [Operations](https://superspaceos.com/en/operations): Workflows, business rules, actions, and operational exceptions.
- [Intelligence](https://superspaceos.com/en/intelligence): Operational context for AI and illustrative reliability and inference-cost scenarios.
- [Applications](https://superspaceos.com/en/applications): Examples of applications built on shared records and rules.
- [Capabilities](https://superspaceos.com/en/capabilities): Resource Allocation and examples across operations.
- [How it works](https://superspaceos.com/en/how-it-works): Assisted implementation, managed software, platform architecture, and product status.
- [FAQ](https://superspaceos.com/en/faq): What to start with and how Superspace works with your team.
- [Labs](https://superspaceos.com/en/labs): Research directions and published experimental systems.
- [Journal](https://superspaceos.com/en/journal): Published writing on engineering, research, operations, and company building.
- [Contact](https://superspaceos.com/en/contact): Get in touch about a workflow.
- [Superspace in Spanish](https://superspaceos.com/es): Spanish-language homepage and navigation.

## Optional

- [Company](https://superspaceos.com/en/company): The company, founder, and long-term vision.
- [Privacy notice](https://superspaceos.com/en/privacy): Published privacy information.
- [Website terms](https://superspaceos.com/en/terms): Terms for use of the public website.
`,
    { headers: { "content-type": "text/plain; charset=utf-8" } },
  );
}
