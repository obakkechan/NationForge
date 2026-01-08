/**
 * NationForge - Governance Engine
 * 統治システムエンジン
 */

import { Nation } from './Nation';
import { Proposal, ProposalStatus, Vote } from '../types';

export class GovernanceEngine {
  private nation: Nation;
  private activeProposals: Proposal[] = [];

  constructor(nation: Nation) {
    this.nation = nation;
  }

  /**
   * 統治システムを更新
   */
  update(): void {
    this.processProposals();
    this.updateStability();
  }

  /**
   * 提案を処理
   */
  private processProposals(): void {
    const now = new Date();
    
    for (const proposal of this.activeProposals) {
      if (proposal.status === ProposalStatus.VOTING && 
          proposal.votingDeadline <= now) {
        this.finalizeProposal(proposal);
      }
    }
  }

  /**
   * 提案を確定
   */
  private finalizeProposal(proposal: Proposal): void {
    const votesFor = proposal.votes.filter(v => v.choice === true).length;
    const votesAgainst = proposal.votes.filter(v => v.choice === false).length;
    const abstentions = this.nation.citizens.length - proposal.votes.length;
    
    proposal.result = {
      passed: votesFor > votesAgainst,
      votesFor,
      votesAgainst,
      abstentions,
      turnout: proposal.votes.length / this.nation.citizens.length,
    };

    proposal.status = proposal.result.passed ? 
      ProposalStatus.PASSED : 
      ProposalStatus.REJECTED;

    console.log(`🗳️ 提案「${proposal.title}」の投票結果:`);
    console.log(`   賛成: ${votesFor} | 反対: ${votesAgainst}`);
    console.log(`   結果: ${proposal.result.passed ? '可決 ✅' : '否決 ❌'}`);
  }

  /**
   * 安定性を更新
   */
  private updateStability(): void {
    // 幸福度による影響
    const happinessImpact = (this.nation.stats.happiness - 70) * 0.01;
    
    // 汚職度による影響
    const corruptionImpact = (this.nation.stats.corruption - 20) * -0.01;
    
    // 経済状況による影響
    const economicImpact = (this.nation.economy.unemployment < 0.10 ? 0.5 : -0.5) * 0.01;
    
    this.nation.stats.stability += (happinessImpact + corruptionImpact + economicImpact) / 365;
    
    // 範囲制限
    this.nation.stats.stability = Math.max(0, Math.min(100, this.nation.stats.stability));
  }

  /**
   * 新しい提案を作成
   */
  createProposal(proposal: Omit<Proposal, 'id' | 'votes' | 'status' | 'createdAt'>): Proposal {
    const newProposal: Proposal = {
      ...proposal,
      id: `prop_${Date.now()}`,
      status: ProposalStatus.VOTING,
      createdAt: new Date(),
      votes: [],
    };

    this.activeProposals.push(newProposal);
    
    console.log(`📋 新しい提案「${newProposal.title}」が作成されました`);
    
    return newProposal;
  }

  /**
   * 投票
   */
  vote(proposalId: string, citizenId: string, choice: boolean): void {
    const proposal = this.activeProposals.find(p => p.id === proposalId);
    
    if (!proposal) {
      throw new Error('提案が見つかりません');
    }

    if (proposal.status !== ProposalStatus.VOTING) {
      throw new Error('この提案は投票受付中ではありません');
    }

    const existingVote = proposal.votes.find(v => v.citizenId === citizenId);
    if (existingVote) {
      throw new Error('すでに投票済みです');
    }

    const vote: Vote = {
      id: `vote_${Date.now()}`,
      citizenId,
      proposalId,
      choice,
      weight: 1,
      timestamp: new Date(),
    };

    proposal.votes.push(vote);
  }
}
