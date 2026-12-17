import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3, Code2, Trophy, Users } from 'lucide-react';
import Logo from '../components/common/Logo';

const LandingPage = () => {
  const leaderboard = [
    ['1', 'kestrel', '8,420'],
    ['2', 'aurelia', '8,190'],
    ['3', 'm0nsoon', '7,940'],
    ['4', 'nullbyte', '7,716'],
    ['5', 'tesselate', '7,560'],
  ];

  return (
    <div className="xorbit-public-page">
      <header className="xorbit-public-header">
        <Link to="/" className="xorbit-public-brand" aria-label="Xorbit home">
          <span className="xorbit-public-logo"><Logo className="h-full w-full" /></span>
          <span>Xorbit</span>
        </Link>

        <nav className="xorbit-public-nav" aria-label="Main navigation">
          <a href="#product">Product</a>
          <a href="#contests">Contests</a>
          <a href="#problems">Problems</a>
          <a href="#rankings">Rankings</a>
        </nav>

        <div className="xorbit-public-actions">
          <Link to="/login" className="xorbit-signin">Sign in</Link>
          <Link to="/register" className="xorbit-start">Start competing <ArrowRight size={14} /></Link>
        </div>
      </header>

      <main>
        <section id="product" className="xorbit-hero">
          <div className="xorbit-hero-copy">
            <h1>Unified competitive<br />programming hub</h1>
            <p>
              Xorbit brings contests, problem sets, rankings, and progress
              into one focused workspace - built for competitive
              programmers who care about accepted solution.
            </p>
            <div className="xorbit-hero-actions">
              <Link to="/register" className="xorbit-primary">Start competing <ArrowRight size={15} /></Link>
              <Link to="/contests" className="xorbit-secondary">Explore contests</Link>
            </div>
            <div className="xorbit-status">
              <div className="xorbit-status-line"><span>Platform status</span><span>Waiting to the server...</span></div>
              <div className="xorbit-status-track"><i /></div>
            </div>
          </div>

          <div className="xorbit-showcase" aria-label="Xorbit contest preview">
            <div className="xorbit-leaderboard">
              <div className="xorbit-board-head"><span /> <span>Standings</span></div>
              {leaderboard.map(([rank, name, rating]) => (
                <div className="xorbit-board-row" key={name}>
                  <span>{rank}</span>
                  <span><b>{name}</b><small>{672 - Number(rank) * 47} solved</small></span>
                  <strong>{rating}</strong>
                </div>
              ))}
              <div className="xorbit-rating">
                <small>Your Rating</small>
                <strong>2,148 <span>+37 this round</span></strong>
                <small>New round in 02:14:19</small>
              </div>
            </div>

            <div className="xorbit-editor">
              <div className="xorbit-editor-head">
                <span>⌁ xorbit.dev/contest/weekly-48</span>
                <b><i /> Live</b>
              </div>
              <div className="xorbit-problem">
                <div><span>Weekly Round 48</span><b>Medium</b></div>
                <h3>Longest Balanced Path</h3>
                <p>Return the length of the longest balanced path in a binary tree.</p>
              </div>
              <div className="xorbit-code">
                <div><span>1</span><code>// Longest balanced path</code></div>
                <div><span>2</span><code><em>int</em> solve(TreeNode root) &#123;</code></div>
                <div><span>3</span><code>  <em>int</em> result = 0;</code></div>
                <div><span>4</span><code>  dfs(root);</code></div>
                <div><span>5</span><code>  <em>return</em> result;</code></div>
                <div><span>6</span><code>&#125;</code></div>
                <div><span>7</span><code></code></div>
                <div><span>8</span><code><em>int</em> dfs(TreeNode node) &#123;</code></div>
                <div><span>9</span><code>  // find best balance</code></div>
                <div><span>10</span><code>&#125;</code></div>
              </div>
              <div className="xorbit-editor-foot">
                <span>● Accepted</span>
                <div><b>12 / 12 tests</b><small>Memory 16.2 MB</small></div>
              </div>
            </div>
          </div>
        </section>

        <section id="contests" className="xorbit-features">
          <h2>Everything you need to compete</h2>
          <p>The essentials of competitive programming, designed as one coherent system instead of a stack of disconnected tools.</p>
          <div className="xorbit-feature-grid">
            <article id="problems">
              <span><Code2 size={20} /></span>
              <h3>Curated Problems</h3>
              <p>Practice focused problem sets that build real contest-ready skills.</p>
            </article>
            <article id="rankings">
              <span><BarChart3 size={20} /></span>
              <h3>Live Rankings</h3>
              <p>Track ratings and standings across every contest and platform.</p>
            </article>
            <article>
              <span><Trophy size={20} /></span>
              <h3>Weekly Contests</h3>
              <p>Compete regularly in a fast, structured and reliable environment.</p>
            </article>
            <article>
              <span><Users size={20} /></span>
              <h3>Your Progress</h3>
              <p>See your solved problems, streaks and growth in one place.</p>
            </article>
          </div>
        </section>
      </main>
    </div>
  );
};

export default LandingPage;
