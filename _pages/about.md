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

<div class="academic-body">

  <!-- News -->
  <section class="content-section" id="news" aria-labelledby="news-heading">
    <h2 class="section-title" id="news-heading">News</h2>

    <ul class="news-list" id="news-list">
      <li class="news-row">
        <time class="row-date">2026.08</time>
        <div class="row-text"><em>&ldquo;Detecting implicit inconsistency in multimodal fake news via fine-grained cross-modal adaptive reasoning&rdquo;</em> accepted by <strong>Information Processing &amp; Management</strong>.</div>
      </li>
      <li class="news-row">
        <time class="row-date">2026.07</time>
        <div class="row-text"><em>&ldquo;Evidential Item Response Theory to Quantify Uncertainty of Cognitive Diagnosis&rdquo;</em> published in <strong>ECML PKDD 2026</strong>.</div>
      </li>
      <li class="news-row">
        <time class="row-date">2026.06</time>
        <div class="row-text"><em>&ldquo;Towards higher quality and fewer hallucinations: A multi-agent collaboration framework for LLMs&rdquo;</em> accepted by <strong>Information Processing &amp; Management</strong>.</div>
      </li>
      <li class="news-row">
        <time class="row-date">2026.05</time>
        <div class="row-text">Two papers, <em>&ldquo;Group-Aware Cognitive Diagnosis&rdquo;</em> and <em>&ldquo;Topology-Preserving Incremental Cognitive Diagnosis&rdquo;</em>, published in <strong>CogSci 2026</strong>.</div>
      </li>
      <li class="news-row">
        <time class="row-date">2026.05</time>
        <div class="row-text"><em>&ldquo;基于视觉语言模型的多模态学生参与度预测方法&rdquo;</em> accepted by <strong>Acta Automatica Sinica (自动化学报)</strong>.</div>
      </li>
      <li class="news-row news-row--extra" hidden>
        <time class="row-date">2026.04</time>
        <div class="row-text"><em>&ldquo;Good Ranks Follow Good Answers: Unsupervised Answer-Driven Reranking for Multimodal Document QA&rdquo;</em> accepted to <strong>SIGIR 2026</strong>.</div>
      </li>
      <li class="news-row news-row--extra" hidden>
        <time class="row-date">2026.01</time>
        <div class="row-text">Paper accepted by <strong>ACM Transactions on Information Systems</strong>.</div>
      </li>
      <li class="news-row news-row--extra" hidden>
        <time class="row-date">2025.12</time>
        <div class="row-text">Paper accepted by <strong>IEEE Transactions on Multimedia</strong>.</div>
      </li>
      <li class="news-row news-row--extra" hidden>
        <time class="row-date">2025.08</time>
        <div class="row-text">Paper accepted by <strong>Information Processing &amp; Management</strong>.</div>
      </li>
      <li class="news-row news-row--extra" hidden>
        <time class="row-date">2025.07</time>
        <div class="row-text">Paper accepted by <strong>Neural Networks</strong>.</div>
      </li>
      <li class="news-row news-row--extra" hidden>
        <time class="row-date">2025.04</time>
        <div class="row-text">Paper accepted by <strong>Knowledge-Based Systems</strong>.</div>
      </li>
      <li class="news-row news-row--extra" hidden>
        <time class="row-date">2024.12</time>
        <div class="row-text">Paper accepted to <strong>AAAI 2025</strong>.</div>
      </li>
      <li class="news-row news-row--extra" hidden>
        <time class="row-date">2024.11</time>
        <div class="row-text">Paper accepted to <strong>KDD 2025</strong>.</div>
      </li>
    </ul>

    <button type="button" class="news-toggle-btn" id="news-toggle-btn" aria-expanded="false">
      Show all news (13)
    </button>
  </section>

  <!-- Selected Publications -->
  <section class="content-section" id="selected-publications" aria-labelledby="publications-heading">
    <div class="section-head">
      <h2 class="section-title" id="publications-heading">Selected Publications</h2>
      <span class="section-note">
        &#9993; Corresponding Author &middot; &dagger; Equal Contribution &middot;
        <span id="pub-visible-count">{{ total_papers }} papers</span>
      </span>
    </div>

    <div class="pub-toolbar" role="region" aria-label="Filter publications">
      <div class="pub-toolbar__left">
        <div class="filter-tabs" role="group" aria-label="Filter by type">
          <button type="button" class="filter-tab is-active" data-filter-type="all">All ({{ total_papers }})</button>
          <button type="button" class="filter-tab" data-filter-type="journal">Journal ({{ journal_count }})</button>
          <button type="button" class="filter-tab" data-filter-type="conference">Conference ({{ conf_count }})</button>
        </div>

        <div class="year-tabs" role="group" aria-label="Filter by year">
          <button type="button" class="year-tab is-active" data-filter-year="all">All Years</button>
          <button type="button" class="year-tab" data-filter-year="2026">2026</button>
          <button type="button" class="year-tab" data-filter-year="2025">2025</button>
          <button type="button" class="year-tab" data-filter-year="2024">2024</button>
          <button type="button" class="year-tab" data-filter-year="earlier">2020&ndash;2023</button>
        </div>
      </div>

      <div class="pub-search">
        <i class="fas fa-search pub-search__icon" aria-hidden="true"></i>
        <input type="search" id="pub-search-input" class="pub-search__input" placeholder="Search publications..." aria-label="Search publications">
      </div>
    </div>

    <div class="publications-list" id="publications-list">
      {% for paper in site.data.publications %}
        {% assign p_type = "other" %}
        {% assign p_type_short = "P" %}
        {% if paper.venue contains '[J]' %}
          {% assign p_type = "journal" %}
          {% assign p_type_short = "Journal" %}
        {% elsif paper.venue contains '[C]' %}
          {% assign p_type = "conference" %}
          {% assign p_type_short = "Conference" %}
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
                    aria-label="Enlarge overview figure for {{ paper.title | escape }}">
              <img src="{{ paper.image | relative_url }}" alt="Overview figure of {{ paper.title | escape }}" loading="{% if forloop.index <= 4 %}eager{% else %}lazy{% endif %}" decoding="async">
            </button>
          </div>

          <div class="paper-box-text">
            <h3 class="paper-title">
              {% if has_link %}
                <a href="{{ paper.link }}" target="_blank" rel="noopener noreferrer">{{ paper.title }}</a>
              {% else %}
                <span>{{ paper.title }}</span>
              {% endif %}
            </h3>

            <p class="paper-authors">{{ paper.authors | replace: '✉', '<span class="corr-mark" title="Corresponding Author">&#9993;</span>' }}</p>

            <p class="paper-venue">
              <span class="paper-venue__tag paper-venue__tag--{{ p_type }}">{{ p_type_short }}</span>
              <em>{{ clean_venue }}</em>
            </p>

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

  <!-- Honors & Awards -->
  <section class="content-section" id="honors-and-awards" aria-labelledby="honors-heading">
    <h2 class="section-title" id="honors-heading">Honors &amp; Awards</h2>

    <ul class="cv-rows">
      <li class="cv-row-item">
        <span class="row-date">2023</span>
        <div class="row-text">Special Prize, President's Scholarship for Postgraduate Students.</div>
      </li>
      <li class="cv-row-item">
        <span class="row-date">2023</span>
        <div class="row-text">China National Scholarship for Graduate Students.</div>
      </li>
      <li class="cv-row-item">
        <span class="row-date">2023</span>
        <div class="row-text">Best Applied Paper Award, CCF BigData 2023.</div>
      </li>
      <li class="cv-row-item">
        <span class="row-date">2023</span>
        <div class="row-text"><strong>1st Place</strong>, <a href="https://ai4ed.cc/competitions/aaai2023competition" target="_blank" rel="noopener noreferrer">AAAI 2023 Global Knowledge Tracing Challenge</a>.</div>
      </li>
      <li class="cv-row-item">
        <span class="row-date">2023</span>
        <div class="row-text"><strong>4th Place</strong> (Task 2), <a href="https://aistudio.baidu.com/aistudio/projectdetail/6120125" target="_blank" rel="noopener noreferrer">Baidu 2023 CTI Challenge</a>.</div>
      </li>
      <li class="cv-row-item">
        <span class="row-date">2022</span>
        <div class="row-text"><strong>1st Place</strong> (Task 4), <a href="https://eedi.com/projects/neurips-2022" target="_blank" rel="noopener noreferrer">NeurIPS 2022 CausalML Challenge</a>.</div>
      </li>
      <li class="cv-row-item">
        <span class="row-date">2022</span>
        <div class="row-text"><strong>1st Place</strong> (Phase I, Tracks 1 &amp; 2; Phase II, Track 1) &amp; <strong>2nd Place</strong> (Phase II, Track 2), <a href="https://github.com/YangAzure/CSEDMDataChallenge" target="_blank" rel="noopener noreferrer">EDM 2022 2nd CSEDM Data Challenge</a>.</div>
      </li>
      <li class="cv-row-item">
        <span class="row-date">2021</span>
        <div class="row-text"><strong>Top 10</strong> (Task 1), <a href="https://algo.qq.com/" target="_blank" rel="noopener noreferrer">Tencent 2021 Advertising Algorithm Challenge</a>.</div>
      </li>
      <li class="cv-row-item">
        <span class="row-date">2020</span>
        <div class="row-text"><strong>1st Place</strong> (Task 2), <a href="https://eedi.com/projects/neurips-education-challenge" target="_blank" rel="noopener noreferrer">NeurIPS 2020 Education Challenge</a>.</div>
      </li>
    </ul>
  </section>

  <!-- Education -->
  <section class="content-section" id="educations" aria-labelledby="educations-heading">
    <h2 class="section-title" id="educations-heading">Education</h2>

    <ul class="cv-rows cv-rows--wide-date">
      <li class="cv-row-item">
        <span class="row-date">2018.09 &ndash; 2024.06</span>
        <div class="row-text">
          <strong>University of Science and Technology of China (USTC)</strong><br>
          <span class="row-sub">Ph.D. in Data Science, School of Artificial Intelligence and Data Science</span>
        </div>
      </li>
      <li class="cv-row-item">
        <span class="row-date">2014.09 &ndash; 2018.06</span>
        <div class="row-text">
          <strong>Wuhan University (WHU)</strong><br>
          <span class="row-sub">B.Eng. in Measurement and Control Technology and Instrumentation, School of Electronic Information</span>
        </div>
      </li>
    </ul>
  </section>

  <!-- Academic Services -->
  <section class="content-section" id="services" aria-labelledby="services-heading">
    <h2 class="section-title" id="services-heading">Academic Services</h2>

    <div class="services-block">
      <div class="service-entry">
        <h3 class="service-entry__label">Journal Reviewer</h3>
        <ul class="service-list">
          <li>IEEE Transactions on Knowledge and Data Engineering (TKDE)</li>
          <li>IEEE Transactions on Neural Networks and Learning Systems (TNNLS)</li>
          <li>IEEE Transactions on Systems, Man, and Cybernetics (TSMC)</li>
          <li>IEEE Transactions on Learning Technologies (TLT)</li>
          <li>IEEE Transactions on Emerging Topics in Computational Intelligence (TETCI)</li>
          <li>ACM Transactions on Information Systems (TOIS)</li>
          <li>Expert Systems with Applications (ESWA)</li>
          <li>Knowledge-Based Systems (KBS)</li>
          <li>Information Processing &amp; Management (IPM)</li>
        </ul>
      </div>

      <div class="service-entry">
        <h3 class="service-entry__label">Program Committee</h3>
        <p class="service-inline">SIGIR &middot; AAAI &middot; KDD &middot; IJCAI &middot; TheWebConf</p>
      </div>
    </div>
  </section>

  <!-- Internships -->
  <section class="content-section" id="internships" aria-labelledby="internships-heading">
    <h2 class="section-title" id="internships-heading">Internships</h2>

    <ul class="cv-rows cv-rows--wide-date">
      <li class="cv-row-item">
        <span class="row-date">2018.03 &ndash; 2018.08</span>
        <div class="row-text">
          <strong><a href="https://www.iflytek.com/en/" target="_blank" rel="noopener noreferrer">iFLYTEK</a></strong>, Hefei, China
        </div>
      </li>
      <li class="cv-row-item">
        <span class="row-date">2017.07 &ndash; 2017.09</span>
        <div class="row-text">
          <strong><a href="https://www.tsmc.com/schinese" target="_blank" rel="noopener noreferrer">TSMC</a></strong>, Shanghai, China
        </div>
      </li>
    </ul>
  </section>

</div>
