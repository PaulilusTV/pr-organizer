import { Octokit } from '@octokit/rest';
import { Command } from 'commander';

const program = new Command();
const octokit = new Octokit();

program
  .name('pr-organizer')
  .description('Organize and manage GitHub Pull Requests faster')
  .option('-r, --repo <repo>', 'GitHub repository')
  .option('-o, --owner <owner>', 'GitHub organization')
  .option('-t, --token <token>', 'GitHub Personal Access Token')
  .parse(process.argv);

async function listPRs() {
  const { owner, repo } = program.opts();
  const { data } = await octokit.rest.pulls.list({
    owner,
    repo,
    state: 'open',
  });

  console.log(`Found ${data.length} open PRs:`);
  data.forEach((pr: any) => {
    console.log(`  #${pr.number} - ${pr.title} (by ${pr.user.login})`);
  });
}

listPRs();
