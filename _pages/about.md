---
permalink: /
title: ""
excerpt: ""
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

{% assign total_papers = site.data.publications | size %}
{% assign journal_count = 0 %}
{% assign conf_count = 0 %}
{% for paper in site.data.publications %}
  {% if paper.venue contains '[J]' %}
    {% assign journal_count = journal_count | plus: 1 %}
  {% elsif paper.venue contains '[C]' %}
    {% assign conf_count = conf_count | plus: 1 %}
  {% endif %}
{% endfor %}

<!-- Editorial Facts & Research Focus Strip -->
<section class="editorial-strip" aria-label="Research overview">
  <div class="editorial-strip__cell">
    <span class="editorial-strip__label">Selected Works</span>
    <div class="editorial-strip__metric">{{ total_papers }}</div>
    <p class="editorial-strip__note">{{ journal_count }} Journals &middot; {{ conf_count }} Conferences</p>
  </div>
  <div class="editorial-strip__cell">
    <span class="editorial-strip__label">Research Focus</span>
    <p class="editorial-strip__topics">Data Mining, Knowledge Discovery, User Modeling, and Intelligent Education.</p>
  </div>
  <div class="editorial-strip__cell editorial-strip__cell--wide">
    <span class="editorial-strip__label">Collaboration</span>
    <p class="editorial-strip__collab">
      I am always open to research discussions, academic exchanges, and potential collaborations. Please feel free to <a href="mailto:{{ site.author.email }}">reach out via email</a> if our interests align.
    </p>
  </div>
</section>

<div class="content-grid">

  <div class="main-column">

    <!-- 01. Selected Publications -->
    <section class="content-section" id="selected-publications" aria-labelledby="publications-heading">
      <header class="section-header">
        <div class="section-header__left">
          <span class="section-index" aria-hidden="true">01</span>
          <h2 class="section-title" id="publications-heading">Selected <em>Publications</em></h2>
        </div>
        <div class="section-header__right">
          <span class="section-count" id="pub-visible-count">{{ total_papers }} works</span>
        </div>
      </header>

      <div class="pub-legend">
        <span>&#9993; Corresponding Author</span>
        <span class="legend-sep" aria-hidden="true">&middot;</span>
        <span>&dagger; Equal Contribution</span>
        <span class="legend-sep" aria-hidden="true">&middot;</span>
        <span>Select any figure to view full architecture</span>
      </div>

      <div class="pub-toolbar" role="region" aria-label="Filter publications">
        <div class="pub-toolbar__primary">
          <div class="filter-tabs" role="group" aria-label="Filter by publication type">
            <button type="button" class="filter-tab is-active" data-filter-type="all">All <span class="filter-tab__count">{{ total_papers }}</span></button>
            <button type="button" class="filter-tab" data-filter-type="journal">Journals <span class="filter-tab__count">{{ journal_count }}</span></button>
            <button type="button" class="filter-tab" data-filter-type="conference">Conferences <span class="filter-tab__count">{{ conf_count }}</span></button>
          </div>

          <div class="pub-search">
            <i class="fas fa-search pub-search__icon" aria-hidden="true"></i>
            <input type="search" id="pub-search-input" class="pub-search__input" placeholder="Filter by title, venue, keyword..." aria-label="Search publications">
          </div>
        </div>

        <div class="year-tabs" role="group" aria-label="Filter by publication year">
          <span class="year-tabs__label">Year</span>
          <button type="button" class="year-tab is-active" data-filter-year="all">All</button>
          <button type="button" class="year-tab" data-filter-year="2026">2026</button>
          <button type="button" class="year-tab" data-filter-year="2025">2025</button>
          <button type="button" class="year-tab" data-filter-year="2024">2024</button>
          <button type="button" class="year-tab" data-filter-year="earlier">2020&ndash;2023</button>
        </div>
      </div>

      <div class="publications-list" id="publications-list">
        {% for paper in site.data.publications %}
          {% assign p_type = "other" %}
          {% assign p_type_label = "Paper" %}
          {% if paper.venue contains '[J]' %}
            {% assign p_type = "journal" %}
            {% assign p_type_label = "Journal" %}
          {% elsif paper.venue contains '[C]' %}
            {% assign p_type = "conference" %}
            {% assign p_type_label = "Conference" %}
          {% endif %}

          {% assign p_year = "other" %}
          {% if paper.venue contains '2027' %}{% assign p_year = "2027" %}
          {% elsif paper.venue contains '2026' %}{% assign p_year = "2026" %}
          {% elsif paper.venue contains '2025' %}{% assign p_year = "2025" %}
          {% elsif paper.venue contains '2024' %}{% assign p_year = "2024" %}
          {% elsif paper.venue contains '2023' %}{% assign p_year = "2023" %}
          {% elsif paper.venue contains '2022' %}{% assign p_year = "2022" %}
          {% elsif paper.venue contains '2021' %}{% assign p_year = "2021" %}
          {% elsif paper.venue contains '2020' %}{% assign p_year = "2020" %}
          {% endif %}

          {% assign clean_venue = paper.venue | strip_html | remove: '[J]' | remove: '[C]' | strip %}
          {% assign has_link = false %}
          {% if paper.link and paper.link != "" %}
            {% assign has_link = true %}
          {% endif %}

          <article class="paper-box"
                   data-type="{{ p_type }}"
                   data-year="{{ p_year }}"
                   data-title="{{ paper.title | downcase | escape }}"
                   data-venue="{{ clean_venue | downcase | escape }}"
                   data-authors="{{ paper.authors | strip_html | downcase | escape }}"
                   data-intro="{{ paper.intro | downcase | escape }}">
            <div class="paper-box-image">
              <button type="button"
                      class="paper-figure-trigger"
                      data-lightbox-src="{{ paper.image | relative_url | escape }}"
                      data-lightbox-title="{{ paper.title | escape }}"
                      data-lightbox-venue="{{ clean_venue | escape }}"
                      data-lightbox-link="{{ paper.link | escape }}"
                      aria-label="Inspect framework diagram for {{ paper.title | escape }}">
                <img src="{{ paper.image | relative_url }}" alt="Overview diagram of {{ paper.title | escape }}" loading="{% if forloop.index <= 4 %}eager{% else %}lazy{% endif %}" decoding="async">
                <span class="paper-figure-zoom" aria-hidden="true">Inspect &nearr;</span>
              </button>
            </div>

            <div class="paper-box-text">
              <div class="paper-meta-line">
                <span class="paper-num">{% if forloop.index < 10 %}0{% endif %}{{ forloop.index }}</span>
                <span class="meta-dot" aria-hidden="true">&middot;</span>
                <span class="paper-kind paper-kind--{{ p_type }}">{{ p_type_label }}</span>
                {% if p_year != "other" %}
                  <span class="meta-dot" aria-hidden="true">&middot;</span>
                  <span class="paper-year">{{ p_year }}</span>
                {% endif %}
                {% unless has_link %}
                  <span class="meta-dot" aria-hidden="true">&middot;</span>
                  <span class="paper-status">In Press</span>
                {% endunless %}
              </div>

              <h3 class="paper-title">
                {% if has_link %}
                  <a href="{{ paper.link }}" target="_blank" rel="noopener noreferrer">
                    {{ paper.title }}<span class="paper-title__ext" aria-hidden="true">&nearr;</span>
                  </a>
                {% else %}
                  <span>{{ paper.title }}</span>
                {% endif %}
              </h3>

              <p class="paper-authors">{{ paper.authors | replace: '✉', '<span class="corr-mark" title="Corresponding Author">&#9993;</span>' }}</p>
              <p class="paper-venue"><em>{{ clean_venue }}</em></p>

              {% if paper.intro and paper.intro != "" %}
                <p class="paper-intro">{{ paper.intro }}</p>
              {% endif %}
            </div>
          </article>
        {% endfor %}
      </div>

      <div class="pub-empty-state" id="pub-empty-state" hidden>
        <p>No publications match your current filter.</p>
        <button type="button" class="reset-filter-btn" id="reset-pub-filters">Reset filters</button>
      </div>
    </section>

    <!-- 02. Honors & Awards -->
    <section class="content-section" id="honors-and-awards" aria-labelledby="honors-heading">
      <header class="section-header">
        <div class="section-header__left">
          <span class="section-index" aria-hidden="true">02</span>
          <h2 class="section-title" id="honors-heading">Honors &amp; <em>Awards</em></h2>
        </div>
      </header>

      <ol class="ledger-list">
        <li class="ledger-row">
          <span class="ledger-year">2023</span>
          <div class="ledger-main">Special Prize, President's Scholarship for Postgraduate Students.</div>
          <span class="ledger-label ledger-label--accent">Scholarship</span>
        </li>
        <li class="ledger-row">
          <span class="ledger-year">2023</span>
          <div class="ledger-main">China National Scholarship for Graduate Students.</div>
          <span class="ledger-label ledger-label--accent">Scholarship</span>
        </li>
        <li class="ledger-row">
          <span class="ledger-year">2023</span>
          <div class="ledger-main">Best Applied Paper Award, CCF BigData 2023.</div>
          <span class="ledger-label ledger-label--accent">Best Paper</span>
        </li>
        <li class="ledger-row">
          <span class="ledger-year">2023</span>
          <div class="ledger-main"><a href="https://ai4ed.cc/competitions/aaai2023competition" target="_blank" rel="noopener noreferrer">AAAI 2023 Global Knowledge Tracing Challenge</a>.</div>
          <span class="ledger-label">1st Place</span>
        </li>
        <li class="ledger-row">
          <span class="ledger-year">2023</span>
          <div class="ledger-main">Task 2, <a href="https://aistudio.baidu.com/aistudio/projectdetail/6120125" target="_blank" rel="noopener noreferrer">Baidu 2023 CTI Challenge</a>.</div>
          <span class="ledger-label">4th Place</span>
        </li>
        <li class="ledger-row">
          <span class="ledger-year">2022</span>
          <div class="ledger-main">Task 4, <a href="https://eedi.com/projects/neurips-2022" target="_blank" rel="noopener noreferrer">NeurIPS 2022 CausalML Challenge</a>.</div>
          <span class="ledger-label">1st Place</span>
        </li>
        <li class="ledger-row">
          <span class="ledger-year">2022</span>
          <div class="ledger-main">Phase I (Tracks 1 &amp; 2) and Phase II (Track 1: 1st; Track 2: 2nd), <a href="https://github.com/YangAzure/CSEDMDataChallenge" target="_blank" rel="noopener noreferrer">EDM 2022 2nd CSEDM Data Challenge</a>.</div>
          <span class="ledger-label">1st Place</span>
        </li>
        <li class="ledger-row">
          <span class="ledger-year">2021</span>
          <div class="ledger-main">Task 1, <a href="https://algo.qq.com/" target="_blank" rel="noopener noreferrer">Tencent 2021 Advertising Algorithm Challenge</a>.</div>
          <span class="ledger-label">Top 10</span>
        </li>
        <li class="ledger-row">
          <span class="ledger-year">2020</span>
          <div class="ledger-main">Task 2, <a href="https://eedi.com/projects/neurips-education-challenge" target="_blank" rel="noopener noreferrer">NeurIPS 2020 Education Challenge</a>.</div>
          <span class="ledger-label">1st Place</span>
        </li>
      </ol>
    </section>

    <!-- 03. Education -->
    <section class="content-section" id="educations" aria-labelledby="educations-heading">
      <header class="section-header">
        <div class="section-header__left">
          <span class="section-index" aria-hidden="true">03</span>
          <h2 class="section-title" id="educations-heading">Education</h2>
        </div>
      </header>

      <div class="cv-list">
        <div class="cv-row">
          <span class="cv-period">2018.09 &ndash; 2024.06</span>
          <div class="cv-body">
            <h3 class="cv-org">University of Science and Technology of China</h3>
            <p class="cv-sub">Ph.D. in Data Science &middot; School of Artificial Intelligence and Data Science</p>
          </div>
        </div>
        <div class="cv-row">
          <span class="cv-period">2014.09 &ndash; 2018.06</span>
          <div class="cv-body">
            <h3 class="cv-org">Wuhan University</h3>
            <p class="cv-sub">B.Eng. in Measurement and Control Technology and Instrumentation &middot; School of Electronic Information</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 04. Academic Services -->
    <section class="content-section" id="services" aria-labelledby="services-heading">
      <header class="section-header">
        <div class="section-header__left">
          <span class="section-index" aria-hidden="true">04</span>
          <h2 class="section-title" id="services-heading">Academic <em>Services</em></h2>
        </div>
      </header>

      <div class="services-columns">
        <div class="service-group">
          <h3 class="service-group__heading">Journal Reviewer</h3>
          <ul class="service-list">
            <li>IEEE Transactions on Knowledge and Data Engineering</li>
            <li>IEEE Transactions on Neural Networks and Learning Systems</li>
            <li>IEEE Transactions on Systems, Man, and Cybernetics</li>
            <li>IEEE Transactions on Learning Technologies</li>
            <li>IEEE Transactions on Emerging Topics in Computational Intelligence</li>
            <li>ACM Transactions on Information Systems</li>
            <li>Expert Systems with Applications</li>
            <li>Knowledge-Based Systems</li>
            <li>Information Processing &amp; Management</li>
          </ul>
        </div>

        <div class="service-group">
          <h3 class="service-group__heading">Program Committee Member</h3>
          <ul class="service-list service-list--conferences">
            <li>SIGIR</li>
            <li>AAAI</li>
            <li>KDD</li>
            <li>IJCAI</li>
            <li>TheWebConf</li>
          </ul>
        </div>
      </div>
    </section>

    <!-- 05. Internships -->
    <section class="content-section" id="internships" aria-labelledby="internships-heading">
      <header class="section-header">
        <div class="section-header__left">
          <span class="section-index" aria-hidden="true">05</span>
          <h2 class="section-title" id="internships-heading">Internships</h2>
        </div>
      </header>

      <div class="cv-list">
        <div class="cv-row">
          <span class="cv-period">2018.03 &ndash; 2018.08</span>
          <div class="cv-body">
            <h3 class="cv-org"><a href="https://www.iflytek.com/en/" target="_blank" rel="noopener noreferrer">iFLYTEK</a></h3>
            <p class="cv-sub">Hefei, China</p>
          </div>
        </div>
        <div class="cv-row">
          <span class="cv-period">2017.07 &ndash; 2017.09</span>
          <div class="cv-body">
            <h3 class="cv-org"><a href="https://www.tsmc.com/schinese" target="_blank" rel="noopener noreferrer">TSMC</a></h3>
            <p class="cv-sub">Shanghai, China</p>
          </div>
        </div>
      </div>
    </section>

  </div>

  <!-- Frameless Editorial Marginalia: Latest News -->
  <aside class="side-column" aria-labelledby="news">
    <div class="news-marginalia">
      <div class="news-marginalia__header">
        <h2 id="news" class="news-marginalia__title">Latest <em>News</em></h2>
        <span class="news-marginalia__range">2024&ndash;2026</span>
      </div>

      <div class="news-scroll">
        <ol class="news-timeline">
          <li class="news-item">
            <time class="news-date">2026.08</time>
            <p class="news-text"><em>&ldquo;Detecting implicit inconsistency in multimodal fake news via fine-grained cross-modal adaptive reasoning&rdquo;</em> accepted by <strong>Information Processing &amp; Management</strong>.</p>
          </li>
          <li class="news-item">
            <time class="news-date">2026.07</time>
            <p class="news-text"><em>&ldquo;Evidential Item Response Theory to Quantify Uncertainty of Cognitive Diagnosis&rdquo;</em> published in <strong>ECML PKDD 2026</strong>.</p>
          </li>
          <li class="news-item">
            <time class="news-date">2026.06</time>
            <p class="news-text"><em>&ldquo;Towards higher quality and fewer hallucinations: A multi-agent collaboration framework for LLMs&rdquo;</em> accepted by <strong>Information Processing &amp; Management</strong>.</p>
          </li>
          <li class="news-item">
            <time class="news-date">2026.05</time>
            <p class="news-text">Two papers, <em>&ldquo;Group-Aware Cognitive Diagnosis&rdquo;</em> and <em>&ldquo;Topology-Preserving Incremental Cognitive Diagnosis&rdquo;</em>, published in <strong>CogSci 2026</strong>.</p>
          </li>
          <li class="news-item">
            <time class="news-date">2026.05</time>
            <p class="news-text"><em>&ldquo;基于视觉语言模型的多模态学生参与度预测方法&rdquo;</em> accepted by <strong>Acta Automatica Sinica (自动化学报)</strong>.</p>
          </li>
          <li class="news-item">
            <time class="news-date">2026.04</time>
            <p class="news-text"><em>&ldquo;Good Ranks Follow Good Answers: Unsupervised Answer-Driven Reranking for Multimodal Document QA&rdquo;</em> accepted to <strong>SIGIR 2026</strong>.</p>
          </li>
          <li class="news-item">
            <time class="news-date">2026.01</time>
            <p class="news-text">Paper accepted by <strong>ACM Transactions on Information Systems</strong>.</p>
          </li>
          <li class="news-item">
            <time class="news-date">2025.12</time>
            <p class="news-text">Paper accepted by <strong>IEEE Transactions on Multimedia</strong>.</p>
          </li>
          <li class="news-item">
            <time class="news-date">2025.08</time>
            <p class="news-text">Paper accepted by <strong>Information Processing &amp; Management</strong>.</p>
          </li>
          <li class="news-item">
            <time class="news-date">2025.07</time>
            <p class="news-text">Paper accepted by <strong>Neural Networks</strong>.</p>
          </li>
          <li class="news-item">
            <time class="news-date">2025.04</time>
            <p class="news-text">Paper accepted by <strong>Knowledge-Based Systems</strong>.</p>
          </li>
          <li class="news-item">
            <time class="news-date">2024.12</time>
            <p class="news-text">Paper accepted to <strong>AAAI 2025</strong>.</p>
          </li>
          <li class="news-item">
            <time class="news-date">2024.11</time>
            <p class="news-text">Paper accepted to <strong>KDD 2025</strong>.</p>
          </li>
        </ol>
      </div>
    </div>
  </aside>

</div>
