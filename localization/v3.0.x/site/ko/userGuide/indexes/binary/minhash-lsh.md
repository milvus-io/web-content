---
id: minhash-lsh.md
title: MINHASH_LSH
summary: MinHash LSH 인덱스를 사용하여 대규모 텍스트 데이터셋에서 준중복 탐지 및 자카드 유사도 검색 속도를 높입니다.
---
<h1 id="MINHASHLSH" class="common-anchor-header">MINHASH_LSH<button data-href="#MINHASHLSH" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h1><p>대규모 머신러닝 데이터셋, 특히 대규모 언어 모델(LLM)의 훈련 코퍼스 정제와 같은 작업에서는 효율적인 중복 제거 및 유사도 검색이 매우 중요합니다. 수백만 또는 수십억 건의 문서를 처리할 때, 기존의 정확한 일치 검색 방식은 처리 속도가 너무 느리고 비용이 많이 듭니다.</p>
<p>Milvus의 <strong>MINHASH_LSH</strong> 인덱스는 두 가지 강력한 기술을 결합하여 빠르고 확장 가능하며 정확한 근사 중복 제거를 가능하게 합니다:</p>
<ul>
<li><p><a href="https://en.wikipedia.org/wiki/MinHash">MinHash</a>: 문서 유사성을 추정하기 위해 간결한 시그니처(또는 “지문”)를 신속하게 생성합니다.</p></li>
<li><p><a href="https://en.wikipedia.org/wiki/Locality-sensitive_hashing">국소성 민감 해싱(LSH)</a>: MinHash 시그니처를 기반으로 유사한 문서 그룹을 신속하게 찾아냅니다.</p></li>
</ul>
<p>이 가이드에서는 Milvus에서 MINHASH_LSH를 사용하는 데 필요한 개념, 필수 조건, 설정 및 모범 사례를 단계별로 안내합니다.</p>
<h2 id="Overview" class="common-anchor-header">개요<button data-href="#Overview" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h2><h3 id="Jaccard-similarity" class="common-anchor-header">자카드 유사도<button data-href="#Jaccard-similarity" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h3><p>자카드 유사도는 두 집합 A와 B 간의 중첩 정도를 측정하며, 공식적으로는 다음과 같이 정의됩니다.</p>
<p><span class="katex-display" translate="no"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>J</mi><mo stretchy="false">(</mo><mi>A</mi><mo separator="true">,</mo><mi>B</mi><mo stretchy="false">)</mo><mo>=</mo><mfrac><mrow><mi mathvariant="normal">∣</mi><mi>A</mi><mo>∩</mo><mi>B</mi><mi mathvariant="normal">∣</mi></mrow><mrow><mi mathvariant="normal">∣</mi><mi>A</mi><mo>∪</mo><mi>B</mi><mi mathvariant="normal">∣</mi></mrow></mfrac></mrow><annotation encoding="application/x-tex">J(A, B) = \frac{|A \cap B|}{|A \cup B|}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0962em;">J</span><span class="mopen">(</span><span class="mord mathnormal">A</span><span class="mpunct">,</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord mathnormal" style="margin-right:0.0502em;">B</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.363em;vertical-align:-0.936em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.427em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">∣</span><span class="mord mathnormal">A</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">∪</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord mathnormal" style="margin-right:0.0502em;">B</span><span class="mord">∣</span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">∣</span><span class="mord mathnormal">A</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">∩</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord mathnormal" style="margin-right:0.0502em;">B</span><span class="mord">∣</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.936em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span></span></span></span></span></p>
<p>이 값의 범위는 0(완전히 서로 겹치지 않음)에서 1(동일함)까지입니다.</p>
<p>그러나 대규모 데이터셋에서 모든 문서 쌍 간의 자카드 유사도를 정확하게 계산하는 것은 계산 비용이 많이 듭니다. <strong>n이</strong> 클 경우 시간과 메모리 측면에서<strong>O(n²)</strong> 의 복잡도를 보입니다. 이로 인해 LLM 훈련 코퍼스 정리나 웹 규모의 문서 분석과 같은 사용 사례에서는 적용하기 어렵습니다.</p>
<h3 id="MinHash-signatures-Approximate-Jaccard-similarity" class="common-anchor-header">MinHash 시그니처: 자카드 유사도의 근사치<button data-href="#MinHash-signatures-Approximate-Jaccard-similarity" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h3><p><a href="https://en.wikipedia.org/wiki/MinHash">MinHash는</a> 자카드 유사도를 효율적으로 추정하는 방법을 제공하는 확률적 기법입니다. 이 기법은 각 집합을 간결한 <strong>서명 벡터로</strong> 변환하여, 집합 간 유사도를 효율적으로 근사하는 데 필요한 충분한 정보를 보존하는 방식으로 작동합니다.</p>
<p><strong>핵심 개념</strong>:</p>
<p>두 집합이 서로 더 유사할수록, 해당 집합들의 MinHash 시그니처가 동일한 위치에서 일치할 확률이 높아집니다. 이 특성 덕분에 MinHash는 집합 간의 자카드 유사도를 근사할 수 있습니다.</p>
<p>이러한 특성 덕분에 MinHash는 전체 집합을 직접 비교할 필요 없이 집합 간의 <strong>자카드 유사도를 근사할</strong> 수 있습니다.</p>
<p>MinHash 과정은 다음을 포함합니다:</p>
<ol>
<li><p><strong>싱글링</strong>(<strong>Shingling</strong>): 문서를 중첩된 토큰 시퀀스 집합(싱글)으로 변환</p></li>
<li><p><strong>해싱</strong>: 각 싱글에 여러 개의 독립적인 해시 함수를 적용</p></li>
<li><p><strong>최소값 선택</strong>: 각 해시 함수에 대해 모든 쉘링에서 <strong>가장 작은</strong> 해시 값을 기록합니다</p></li>
</ol>
<p>아래 그림에서 전체 과정을 확인할 수 있습니다:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/minhash-workflow.png" alt="Minhash Workflow" class="doc-image" id="minhash-workflow" /> 
   <span>Minhash 워크플로우</span>
  
 </span></p>
<div class="alert note">
<p>사용되는 해시 함수의 개수에 따라 MinHash 서명의 차원이 결정됩니다. 차원이 높을수록 근사 정확도는 향상되지만, 저장 공간과 계산 비용이 증가합니다.</p>
</div>
<h3 id="LSH-for-MinHash" class="common-anchor-header">MinHash를 위한 LSH<button data-href="#LSH-for-MinHash" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h3><p>MinHash 시그니처는 문서 간 정확한 자카드 유사도 계산 비용을 크게 줄여주지만, 대규모 환경에서는 모든 시그니처 벡터 쌍을 일일이 비교하는 방식은 여전히 비효율적입니다.</p>
<p>이를 해결하기 위해 <a href="https://zilliz.com/learn/Local-Sensitivity-Hashing-A-Comprehensive-Guide">LSH가</a> 사용됩니다. LSH는 유사한 항목들이 높은 확률로 동일한 “버킷”에 해시되도록 함으로써, 모든 쌍을 직접 비교할 필요 없이 빠른 근사 유사도 검색을 가능하게 합니다.</p>
<p>이 과정은 다음을 포함합니다:</p>
<ol>
<li><p><strong>서명 분할:</strong></p>
<p><em>n차원</em> MinHash 서명은 <em>b개의</em> 밴드로 나뉩니다. 각 밴드는 <em>r개의</em> 연속된 해시 값을 포함하므로, 전체 서명 길이는 <em>n = b × r을</em> 만족합니다.</p>
<p>예를 들어, 128차원 MinHash 시그니처(<em>n = 128</em>)를 32개의 밴드(<em>b = 32</em>)로 나누면, 각 밴드에는 4개의 해시 값(<em>r = 4</em>)이 포함됩니다.</p></li>
<li><p><strong>밴드 수준 해싱:</strong></p>
<p>분할 후, 각 밴드는 표준 해시 함수를 사용하여 독립적으로 처리되어 버킷에 할당됩니다. 두 서명이 한 밴드 내에서 동일한 해시 값을 생성하는 경우, 즉 동일한 버킷에 속하는 경우, 이들은 잠재적 일치 대상으로 간주됩니다.</p></li>
<li><p><strong>후보 선정:</strong></p>
<p>적어도 하나의 밴드에서 충돌하는 쌍은 유사성 후보로 선정됩니다.</p></li>
</ol>
<div class="alert note">
<p>왜 효과가 있을까요?</p>
<p>수학적으로, 두 서명의 자카드 유사도 <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><annotation encoding="application/x-tex">ss</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal">s</span></span></span></span>일 때,</p>
<ul>
<li><p>두 서명이 한 행(해시 위치)에서 동일할 확률은 <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><annotation encoding="application/x-tex">ss</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal">s이며</span></span></span></span></p></li>
<li><p>한 밴드의 모든 <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><annotation encoding="application/x-tex">rr</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">r</span></span></span></span> 행에서 일치할 확률은 <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><annotation encoding="application/x-tex">srs^r</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6644em;"></span><span class="mord"><span class="mord mathnormal">s</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.6644em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mathnormal mtight" style="margin-right:0.0278em;">r</span></span></span></span></span></span></span></span></span></span></span></p></li>
<li><p><strong>적어도 하나의 밴드에서</strong> 일치할 확률은 <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mo>1−</mo><mo stretchy="false">(</mo><msup><mi>1−sr</mi></msup><msup><mo stretchy="false">)</mo></msup></mrow><annotation encoding="application/x-tex">b1 - (1 - s^r)^b</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">1</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">−</span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="katex-base"><span class="mopen"></span></span> <span class="katex"><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mopen"> </span></span> (<span class="katex-base"><span class="mbin">1</span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="katex-base"><span class="mord"><span class="mord mathnormal"></span></span></span> <span class="katex"><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="mbin">−</span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="katex-base"><span class="mord"><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.6644em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mathnormal mtight" style="margin-right:0.0278em;"></span></span></span></span></span></span></span></span></span> <span class="katex"><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1.0991em;vertical-align:-0.25em;"></span><span class="mord"><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.6644em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mathnormal mtight" style="margin-right:0.0278em;"> s</span></span><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mathnormal mtight" style="margin-right:0.0278em;">r</span></span></span></span></span></span></span></span><span class="mclose"><span class="mclose">)</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8491em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mathnormal mtight">b</span></span></span></span></span></span></span></span></span></span></span></p></li>
</ul>
<p>자세한 내용은 지역성 <a href="https://en.wikipedia.org/wiki/Locality-sensitive_hashing">민</a>감 <a href="https://en.wikipedia.org/wiki/Locality-sensitive_hashing">해싱(Locality-sensitive hashing</a>)을 참조하십시오.</p>
</div>
<p>128차원 MinHash 시그니처를 가진 세 개의 문서를 고려해 보겠습니다:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/lsh-workflow-1.png" alt="Lsh Workflow 1" class="doc-image" id="lsh-workflow-1" /> 
   <span>LSH 워크플로우 1</span>
  
 </span></p>
<p>먼저, LSH는 128차원 서명을 각각 4개의 연속된 값으로 구성된 32개의 밴드로 나눕니다:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/lsh-workflow-2.png" alt="Lsh Workflow 2" class="doc-image" id="lsh-workflow-2" /> 
   <span>LSH 워크플로우 2</span>
  
 </span></p>
<p>그런 다음, 각 밴드는 해시 함수를 사용하여 서로 다른 버킷으로 해시됩니다. 버킷을 공유하는 문서 쌍은 유사성 후보로 선정됩니다. 아래 예시에서, 문서 A와 문서 B는 <strong>밴드 0에서</strong> 해시 결과가 충돌하므로 유사성 후보로 선정됩니다:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/lsh-workflow-3.png" alt="Lsh Workflow 3" class="doc-image" id="lsh-workflow-3" /> 
   <span>LSH 워크플로우 3</span>
  
 </span></p>
<div class="alert note">
<p>밴드 수는 ` <code translate="no">mh_lsh_band</code> ` 매개변수로 제어됩니다. 자세한 내용은 <a href="/docs/ko/minhash-lsh.md#Index-building-params">인덱스 구축 매개변수를</a> 참조하십시오.</p>
</div>
<h3 id="MHJACCARD-Comparing-MinHash-signatures" class="common-anchor-header">MHJACCARD: MinHash 시그니처 비교<button data-href="#MHJACCARD-Comparing-MinHash-signatures" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h3><p>MinHash 시그니처는 고정 길이의 이진 벡터를 사용하여 집합 간의 Jaccard 유사도를 근사화합니다. 그러나 이러한 시그니처는 원본 집합을 보존하지 않기 때문에, <code translate="no">JACCARD</code>, <code translate="no">L2</code> 또는 <code translate="no">COSINE</code> 와 같은 표준 메트릭을 직접 적용하여 비교할 수 없습니다.</p>
<p>이를 해결하기 위해 Milvus는 MinHash 서명을 비교하기 위해 특별히 설계된 ‘ <code translate="no">MHJACCARD</code> ’라는 전용 메트릭 유형을 도입했습니다.</p>
<p>Milvus에서 MinHash를 사용할 때:</p>
<ul>
<li><p>벡터 필드는 반드시 <code translate="no">BINARY_VECTOR</code></p></li>
<li><p><code translate="no">index_type</code> 는 <code translate="no">MINHASH_LSH</code> (또는 <code translate="no">BIN_FLAT</code>)이어야 합니다.</p></li>
<li><p><code translate="no">metric_type</code> 는 다음과 같이 설정되어야 합니다. <code translate="no">MHJACCARD</code></p></li>
</ul>
<p>다른 메트릭을 사용하면 무효 처리되거나 잘못된 결과가 산출됩니다.</p>
<p>이 메트릭 유형에 대한 자세한 내용은 <a href="/docs/ko/metric.md#MHJACCARD">MHJACCARD를</a> 참조하십시오.</p>
<h3 id="Deduplication-workflow" class="common-anchor-header">중복 제거 워크플로우<button data-href="#Deduplication-workflow" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h3><p>MinHash LSH 기반의 중복 제거 프로세스를 통해 Milvus는 컬렉션에 삽입하기 전에 거의 중복된 텍스트 또는 구조화된 레코드를 효율적으로 식별하고 필터링할 수 있습니다.</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/it9wwbcfwhft0rbwosacgltzneb.png" alt="It9wwbcfwhft0rbwosacgltzneb" class="doc-image" id="it9wwbcfwhft0rbwosacgltzneb" /> 
   <span>It9wwbcfwhft0rbwosacgltzneb</span>
  
 </span></p>
<ol>
<li><p><strong>청크 및 전처리</strong>: 입력된 텍스트 데이터 또는 구조화된 데이터(예: 레코드, 필드)를 청크로 분할하고, 텍스트를 정규화(소문자 변환, 구두점 제거)하며, 필요에 따라 스톱워드를 제거합니다.</p></li>
<li><p><strong>특징량 구축</strong>: MinHash에 사용되는 토큰 집합을 구축합니다(예: 텍스트의 쉐링글, 구조화된 데이터의 연결된 필드 토큰).</p></li>
<li><p><strong>MinHash 시그니처 생성</strong>: 각 청크 또는 레코드에 대해 MinHash 시그니처를 계산합니다.</p></li>
<li><p><strong>이진 벡터 변환</strong>: 서명을 Milvus와 호환되는 이진 벡터로 변환합니다.</p></li>
<li><p><strong>삽입 전 검색</strong>: MinHash LSH 인덱스를 사용하여 대상 컬렉션에서 입력 항목과 거의 동일한 중복 항목을 검색합니다.</p></li>
<li><p><strong>삽입 및 저장</strong>: 중복되지 않은 항목만 컬렉션에 삽입합니다. 이 항목들은 향후 중복 제거 검사를 위해 검색 가능해집니다.</p></li>
</ol>
<h2 id="Prerequisites" class="common-anchor-header">필수 조건<button data-href="#Prerequisites" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h2><p>Milvus에서 MinHash LSH를 사용하기 전에 먼저 <strong>MinHash 서명을</strong> 생성해야 합니다. 이 간결한 이진 서명은 집합 간의 Jaccard 유사도를 근사화하며, Milvus에서 <code translate="no">MHJACCARD</code> 기반 검색을 수행하는 데 필수적입니다.</p>
<div class="alert note">
<p><code translate="no">MINHASH_LSH</code> 인덱스용 MinHash 시그니처를 준비하는 방법에는 두 가지가 있습니다.</p>
<ul>
<li><p>외부 도구를 사용하여 직접 시그니처를 생성한 후 BINARY_VECTOR 필드에 삽입하거나,</p></li>
<li><p>내장된 MinHash 함수를 사용하여 텍스트로부터 호환 가능한 이진 벡터를 자동으로 생성할 수 있습니다. MinHash 함수의 종단 간 워크플로우 및 구성 옵션에 대해서는 <a href="/docs/ko/minhash-function.md">MinHash 함수를</a> 참조하십시오.</p></li>
</ul>
</div>
<h3 id="Choose-a-method-to-generate-MinHash-signatures" class="common-anchor-header">MinHash 서명 생성 방법 선택<button data-href="#Choose-a-method-to-generate-MinHash-signatures" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h3><p>워크로드에 따라 다음 중 하나를 선택할 수 있습니다:</p>
<ul>
<li><p>간편성을 위해 Python의 <a href="https://ekzhu.github.io/datasketch/"><code translate="no">datasketch</code></a> (간편함을 위해, 프로토타이핑 시 권장)</p></li>
<li><p>대규모 데이터 세트의 경우 분산 도구(예: Spark, Ray)를 사용합니다</p></li>
<li><p>성능 조정이 중요한 경우 사용자 정의 로직(NumPy, C++ 등)을 구현하십시오</p></li>
</ul>
<p>이 가이드에서는 간편성과 Milvus 입력 형식과의 호환성을 위해 <code translate="no">datasketch</code> 를 사용합니다.</p>
<h3 id="Install-required-libraries" class="common-anchor-header">필요한 라이브러리 설치<button data-href="#Install-required-libraries" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h3><p>이 예제에 필요한 패키지를 설치합니다:</p>
<pre><code translate="no" class="language-bash">pip install pymilvus datasketch numpy
<button class="copy-code-btn"></button></code></pre>
<h3 id="Generate-MinHash-signatures" class="common-anchor-header">MinHash 시그니처 생성<button data-href="#Generate-MinHash-signatures" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h3><p>각 해시 값을 64비트 정수로 표현하는 256차원 MinHash 서명을 생성합니다. 이는 <code translate="no">MINHASH_LSH</code> 에 기대되는 벡터 형식과 일치합니다.</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> datasketch <span class="hljs-keyword">import</span> MinHash
<span class="hljs-keyword">import</span> numpy <span class="hljs-keyword">as</span> np

MINHASH_DIM = <span class="hljs-number">256</span>
HASH_BIT_WIDTH = <span class="hljs-number">64</span>

<span class="hljs-keyword">def</span> <span class="hljs-title function_">generate_minhash_signature</span>(<span class="hljs-params">text, num_perm=MINHASH_DIM</span>) -&gt; <span class="hljs-built_in">bytes</span>:
    m = MinHash(num_perm=num_perm)
    <span class="hljs-keyword">for</span> token <span class="hljs-keyword">in</span> text.lower().split():
        m.update(token.encode(<span class="hljs-string">&quot;utf8&quot;</span>))
    <span class="hljs-keyword">return</span> m.hashvalues.astype(<span class="hljs-string">&#x27;&gt;u8&#x27;</span>).tobytes()  <span class="hljs-comment"># Returns 2048 bytes</span>
<button class="copy-code-btn"></button></code></pre>
<p>각 서명은 256 × 64비트 = 2048바이트입니다. 이 바이트 문자열은 <code translate="no">BINARY_VECTOR</code> 필드에 직접 삽입할 수 있습니다. Milvus에서 사용되는 이진 벡터에 대한 자세한 내용은 <a href="/docs/ko/binary-vector.md">Binary Vector를</a> 참조하십시오.</p>
<h3 id="Optional-Prepare-raw-token-sets-for-refined-search" class="common-anchor-header">(선택 사항) 원시 토큰 세트 준비 (정밀 검색용)<button data-href="#Optional-Prepare-raw-token-sets-for-refined-search" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h3><p>기본적으로 Milvus는 근사적인 이웃을 찾기 위해 MinHash 시그니처와 LSH 인덱스만 사용합니다. 이 방법은 빠르지만 오탐을 반환하거나 근접한 일치 항목을 놓칠 수 있습니다.</p>
<p><strong>정확한 자카드 유사도를</strong> 원할 경우, Milvus는 원본 토큰 세트를 사용하는 정밀 검색을 지원합니다. 이를 활성화하려면:</p>
<ul>
<li><p>토큰 세트를 별도의 ‘ <code translate="no">VARCHAR</code> ’ 필드로 저장합니다</p></li>
<li><p><a href="/docs/ko/minhash-lsh.md#Build-index-parameters-and-create-collection">인덱스 매개변수를 생성할</a> 때 ` <code translate="no">&quot;with_raw_data&quot;: True</code> `를 설정하세요</p></li>
<li><p>그리고 <a href="/docs/ko/minhash-lsh.md#Perform-similarity-search">유사도 검색을 수행할</a> 때 <code translate="no">&quot;mh_search_with_jaccard&quot;: True</code> 를 활성화하세요</p></li>
</ul>
<p><strong>토큰 집합 추출 예시</strong>:</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">extract_token_set</span>(<span class="hljs-params">text: <span class="hljs-built_in">str</span></span>) -&gt; <span class="hljs-built_in">str</span>:
    tokens = <span class="hljs-built_in">set</span>(text.lower().split())
    <span class="hljs-keyword">return</span> <span class="hljs-string">&quot; &quot;</span>.join(tokens)
<button class="copy-code-btn"></button></code></pre>
<h2 id="Use-MinHash-LSH" class="common-anchor-header">MinHash LSH 사용<button data-href="#Use-MinHash-LSH" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h2><p>MinHash 벡터와 원본 토큰 세트가 준비되면, Milvus의 <code translate="no">MINHASH_LSH</code> 를 사용하여 이를 저장, 색인화 및 검색할 수 있습니다.</p>
<h3 id="Connect-to-your-cluster" class="common-anchor-header">클러스터에 연결하세요<button data-href="#Connect-to-your-cluster" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h3><div class="multipleCode">
   <a href="#python">Python</a>
 <a href="#java">   Java</a>
 <a href="#go">   Go</a>
 <a href="#rust">   Rust</a>
 <a href="#cpp">   C++</a>
 <a href="#javascript">   NodeJS</a>
 <a href="#csharp">   C#</a>
 <a href="#bash">   cURL</a>
</div>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient, DataType
<span class="hljs-keyword">from</span> datasketch <span class="hljs-keyword">import</span> MinHash
<span class="hljs-keyword">import</span> numpy <span class="hljs-keyword">as</span> np

client = MilvusClient(uri=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>)  <span class="hljs-comment"># Update if your URI is different</span>
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-keyword">import</span> io.milvus.v2.client.ConnectConfig;
<span class="hljs-keyword">import</span> io.milvus.v2.client.MilvusClientV2;
<span class="hljs-keyword">import</span> io.milvus.v2.common.DataType;
<span class="hljs-keyword">import</span> io.milvus.v2.common.IndexParam;
<span class="hljs-keyword">import</span> io.milvus.v2.service.collection.request.AddFieldReq;
<span class="hljs-keyword">import</span> io.milvus.v2.service.collection.request.CreateCollectionReq;
<span class="hljs-keyword">import</span> io.milvus.v2.service.vector.request.InsertReq;
<span class="hljs-keyword">import</span> io.milvus.v2.service.vector.request.SearchReq;
<span class="hljs-keyword">import</span> io.milvus.v2.service.vector.request.data.BinaryVec;
<span class="hljs-keyword">import</span> io.milvus.v2.service.vector.response.SearchResp;
<span class="hljs-keyword">import</span> com.google.gson.Gson;
<span class="hljs-keyword">import</span> com.google.gson.JsonObject;
<span class="hljs-keyword">import</span> java.util.ArrayList;
<span class="hljs-keyword">import</span> java.util.Arrays;
<span class="hljs-keyword">import</span> java.util.List;
<span class="hljs-keyword">import</span> java.util.Collections;

<span class="hljs-type">ConnectConfig</span> <span class="hljs-variable">connectConfig</span> <span class="hljs-operator">=</span> ConnectConfig.builder()
        .uri(<span class="hljs-string">&quot;http://localhost:19530&quot;</span>)
        .build();
<span class="hljs-type">MilvusClientV2</span> <span class="hljs-variable">client</span> <span class="hljs-operator">=</span> <span class="hljs-keyword">new</span> <span class="hljs-title class_">MilvusClientV2</span>(connectConfig);
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go"><span class="hljs-keyword">import</span> (
    <span class="hljs-string">&quot;context&quot;</span>
    <span class="hljs-string">&quot;log&quot;</span>

    <span class="hljs-string">&quot;github.com/milvus-io/milvus/client/v3/column&quot;</span>
    <span class="hljs-string">&quot;github.com/milvus-io/milvus/client/v3/entity&quot;</span>
    <span class="hljs-string">&quot;github.com/milvus-io/milvus/client/v3/index&quot;</span>
    <span class="hljs-string">&quot;github.com/milvus-io/milvus/client/v3/milvusclient&quot;</span>
)

ctx := context.Background()

client, err := milvusclient.New(ctx, &amp;milvusclient.ClientConfig{
    Address: <span class="hljs-string">&quot;http://localhost:19530&quot;</span>,
})
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
    log.Fatal(err)
}
<span class="hljs-keyword">defer</span> client.Close(ctx)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust"><span class="hljs-keyword">use</span> milvus::v2::prelude::*;
<span class="hljs-keyword">use</span> serde_json::json;
<span class="hljs-keyword">use</span> std::collections::HashMap;

<span class="hljs-keyword">let</span> <span class="hljs-variable">config</span> = ConnectConfig::<span class="hljs-title function_ invoke__">new</span>().<span class="hljs-title function_ invoke__">uri</span>(<span class="hljs-string">&quot;http://localhost:19530&quot;</span>);
<span class="hljs-keyword">let</span> <span class="hljs-variable">client</span> = ClientV2::<span class="hljs-title function_ invoke__">new</span>(&amp;config).<span class="hljs-keyword">await</span>?;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp"><span class="hljs-meta">#<span class="hljs-keyword">include</span> <span class="hljs-string">&quot;milvus/MilvusClientV2.h&quot;</span></span>
<span class="hljs-meta">#<span class="hljs-keyword">include</span> <span class="hljs-string">&lt;iostream&gt;</span></span>

<span class="hljs-keyword">auto</span> client = milvus::MilvusClientV2::<span class="hljs-built_in">Create</span>();

milvus::ConnectParam connect_param{<span class="hljs-string">&quot;http://localhost:19530&quot;</span>};
<span class="hljs-keyword">auto</span> status = client-&gt;<span class="hljs-built_in">Connect</span>(connect_param);
<span class="hljs-keyword">if</span> (!status.<span class="hljs-built_in">IsOk</span>()) {
    std::cout &lt;&lt; status.<span class="hljs-built_in">Message</span>() &lt;&lt; std::endl;
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-keyword">import</span> { <span class="hljs-title class_">MilvusClient</span>, <span class="hljs-title class_">DataType</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;@zilliz/milvus2-sdk-node&#x27;</span>;

<span class="hljs-keyword">const</span> client = <span class="hljs-keyword">new</span> <span class="hljs-title class_">MilvusClient</span>({ <span class="hljs-attr">address</span>: <span class="hljs-string">&#x27;http://localhost:19530&#x27;</span> });
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp"><span class="hljs-keyword">using</span> Milvus.Client.V2;
<span class="hljs-keyword">using</span> Milvus.Client.V2.Types;
<span class="hljs-keyword">using</span> Milvus.Client.V2.Requests.Collection;
<span class="hljs-keyword">using</span> Milvus.Client.V2.Requests.Dml;
<span class="hljs-keyword">using</span> Milvus.Client.V2.Requests.Dql;
<span class="hljs-keyword">using</span> Milvus.Client.V2.Responses.Dql;

MilvusClientV2 client = <span class="hljs-keyword">new</span>(<span class="hljs-keyword">new</span> ConnectConfig
{
    Uri = <span class="hljs-string">&quot;http://localhost:19530&quot;</span>, <span class="hljs-comment">// Update if your URI is different</span>
    Username = <span class="hljs-string">&quot;root&quot;</span>,
    Password = <span class="hljs-string">&quot;Milvus&quot;</span>
});
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-built_in">export</span> CLUSTER_ENDPOINT=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>
<span class="hljs-built_in">export</span> TOKEN=<span class="hljs-string">&quot;root:Milvus&quot;</span>
<button class="copy-code-btn"></button></code></pre>
<h3 id="Define-collection-schema" class="common-anchor-header">컬렉션 스키마 정의<button data-href="#Define-collection-schema" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h3><p>다음과 같이 스키마를 정의합니다:</p>
<ul>
<li><p>주키(Primary Key)</p></li>
<li><p>MinHash 서명을 위한 <code translate="no">BINARY_VECTOR</code> 필드</p></li>
<li><p>원본 토큰 세트를 위한 ` <code translate="no">VARCHAR</code> ` 필드 (정밀 검색이 활성화된 경우)</p></li>
<li><p>선택 사항으로, 원본 텍스트를 위한 ` <code translate="no">document</code> ` 필드</p></li>
</ul>
<div class="multipleCode">
   <a href="#python">Python</a>
 <a href="#java">   Java</a>
 <a href="#go">   Go</a>
 <a href="#rust">   Rust</a>
 <a href="#cpp">   C++</a>
 <a href="#javascript">   NodeJS</a>
 <a href="#csharp">   C#</a>
 <a href="#bash">   cURL</a>
</div>
<pre><code translate="no" class="language-python">VECTOR_DIM = MINHASH_DIM * HASH_BIT_WIDTH  <span class="hljs-comment"># 256 × 64 = 16384 bits</span>

schema = client.create_schema(auto_id=<span class="hljs-literal">False</span>, enable_dynamic_field=<span class="hljs-literal">False</span>)
schema.add_field(<span class="hljs-string">&quot;doc_id&quot;</span>, DataType.INT64, is_primary=<span class="hljs-literal">True</span>)
schema.add_field(<span class="hljs-string">&quot;minhash_signature&quot;</span>, DataType.BINARY_VECTOR, dim=VECTOR_DIM)
schema.add_field(<span class="hljs-string">&quot;token_set&quot;</span>, DataType.VARCHAR, max_length=<span class="hljs-number">1000</span>)  <span class="hljs-comment"># required for refinement</span>
schema.add_field(<span class="hljs-string">&quot;document&quot;</span>, DataType.VARCHAR, max_length=<span class="hljs-number">1000</span>)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-type">int</span> <span class="hljs-variable">VECTOR_DIM</span> <span class="hljs-operator">=</span> <span class="hljs-number">256</span> * <span class="hljs-number">64</span>;  <span class="hljs-comment">// 256 × 64 = 16384 bits</span>

CreateCollectionReq.<span class="hljs-type">CollectionSchema</span> <span class="hljs-variable">schema</span> <span class="hljs-operator">=</span> CreateCollectionReq.CollectionSchema.builder()
        .enableDynamicField(<span class="hljs-literal">false</span>)
        .build();
schema.addField(AddFieldReq.builder()
        .fieldName(<span class="hljs-string">&quot;doc_id&quot;</span>).dataType(DataType.Int64).isPrimaryKey(<span class="hljs-literal">true</span>).build());
schema.addField(AddFieldReq.builder()
        .fieldName(<span class="hljs-string">&quot;minhash_signature&quot;</span>).dataType(DataType.BinaryVector).dimension(VECTOR_DIM).build());
schema.addField(AddFieldReq.builder()
        .fieldName(<span class="hljs-string">&quot;token_set&quot;</span>).dataType(DataType.VarChar).maxLength(<span class="hljs-number">1000</span>).build());
schema.addField(AddFieldReq.builder()
        .fieldName(<span class="hljs-string">&quot;document&quot;</span>).dataType(DataType.VarChar).maxLength(<span class="hljs-number">1000</span>).build());
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go"><span class="hljs-comment">// 256 × 64 = 16384 bits</span>
schema := entity.NewSchema().
    WithField(entity.NewField().WithName(<span class="hljs-string">&quot;doc_id&quot;</span>).WithDataType(entity.FieldTypeInt64).WithIsPrimaryKey(<span class="hljs-literal">true</span>)).
    WithField(entity.NewField().WithName(<span class="hljs-string">&quot;minhash_signature&quot;</span>).WithDataType(entity.FieldTypeBinaryVector).WithDim(<span class="hljs-number">256</span> * <span class="hljs-number">64</span>)).
    WithField(entity.NewField().WithName(<span class="hljs-string">&quot;token_set&quot;</span>).WithDataType(entity.FieldTypeVarChar).WithMaxLength(<span class="hljs-number">1000</span>)).
    WithField(entity.NewField().WithName(<span class="hljs-string">&quot;document&quot;</span>).WithDataType(entity.FieldTypeVarChar).WithMaxLength(<span class="hljs-number">1000</span>))
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust"><span class="hljs-comment">// 256 × 64 = 16384 bits</span>
<span class="hljs-keyword">let</span> <span class="hljs-variable">schema</span> = CollectionSchema::<span class="hljs-title function_ invoke__">new</span>()
    .<span class="hljs-title function_ invoke__">enable_dynamic_field</span>(<span class="hljs-literal">false</span>)
    .<span class="hljs-title function_ invoke__">add_field</span>(FieldSchema::<span class="hljs-title function_ invoke__">new</span>().<span class="hljs-title function_ invoke__">name</span>(<span class="hljs-string">&quot;doc_id&quot;</span>).<span class="hljs-title function_ invoke__">data_type</span>(DataType::Int64).<span class="hljs-title function_ invoke__">primary_key</span>(<span class="hljs-literal">true</span>))
    .<span class="hljs-title function_ invoke__">add_field</span>(FieldSchema::<span class="hljs-title function_ invoke__">new</span>().<span class="hljs-title function_ invoke__">name</span>(<span class="hljs-string">&quot;minhash_signature&quot;</span>).<span class="hljs-title function_ invoke__">data_type</span>(DataType::BinaryVector).<span class="hljs-title function_ invoke__">dimension</span>(<span class="hljs-number">256</span> * <span class="hljs-number">64</span>))
    .<span class="hljs-title function_ invoke__">add_field</span>(FieldSchema::<span class="hljs-title function_ invoke__">new</span>().<span class="hljs-title function_ invoke__">name</span>(<span class="hljs-string">&quot;token_set&quot;</span>).<span class="hljs-title function_ invoke__">data_type</span>(DataType::VarChar).<span class="hljs-title function_ invoke__">max_length</span>(<span class="hljs-number">1000</span>))
    .<span class="hljs-title function_ invoke__">add_field</span>(FieldSchema::<span class="hljs-title function_ invoke__">new</span>().<span class="hljs-title function_ invoke__">name</span>(<span class="hljs-string">&quot;document&quot;</span>).<span class="hljs-title function_ invoke__">data_type</span>(DataType::VarChar).<span class="hljs-title function_ invoke__">max_length</span>(<span class="hljs-number">1000</span>));
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp"><span class="hljs-type">const</span> <span class="hljs-type">int</span> VECTOR_DIM = <span class="hljs-number">256</span> * <span class="hljs-number">64</span>;  <span class="hljs-comment">// 256 × 64 = 16384 bits</span>

milvus::CollectionSchemaPtr schema = std::<span class="hljs-built_in">make_shared</span>&lt;milvus::CollectionSchema&gt;();
schema-&gt;<span class="hljs-built_in">AddField</span>({<span class="hljs-string">&quot;doc_id&quot;</span>, milvus::DataType::INT64, <span class="hljs-string">&quot;&quot;</span>, <span class="hljs-literal">true</span>, <span class="hljs-literal">false</span>});
schema-&gt;<span class="hljs-built_in">AddField</span>(milvus::<span class="hljs-built_in">FieldSchema</span>(<span class="hljs-string">&quot;minhash_signature&quot;</span>, milvus::DataType::BINARY_VECTOR).<span class="hljs-built_in">WithDimension</span>(VECTOR_DIM));
schema-&gt;<span class="hljs-built_in">AddField</span>(milvus::<span class="hljs-built_in">FieldSchema</span>(<span class="hljs-string">&quot;token_set&quot;</span>, milvus::DataType::VARCHAR).<span class="hljs-built_in">WithMaxLength</span>(<span class="hljs-number">1000</span>));
schema-&gt;<span class="hljs-built_in">AddField</span>(milvus::<span class="hljs-built_in">FieldSchema</span>(<span class="hljs-string">&quot;document&quot;</span>, milvus::DataType::VARCHAR).<span class="hljs-built_in">WithMaxLength</span>(<span class="hljs-number">1000</span>));
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-keyword">const</span> <span class="hljs-variable constant_">VECTOR_DIM</span> = <span class="hljs-number">256</span> * <span class="hljs-number">64</span>; <span class="hljs-comment">// 256 × 64 = 16384 bits</span>

<span class="hljs-keyword">const</span> schema = [
  { <span class="hljs-attr">name</span>: <span class="hljs-string">&#x27;doc_id&#x27;</span>, <span class="hljs-attr">data_type</span>: <span class="hljs-title class_">DataType</span>.<span class="hljs-property">Int64</span>, <span class="hljs-attr">is_primary_key</span>: <span class="hljs-literal">true</span> },
  { <span class="hljs-attr">name</span>: <span class="hljs-string">&#x27;minhash_signature&#x27;</span>, <span class="hljs-attr">data_type</span>: <span class="hljs-title class_">DataType</span>.<span class="hljs-property">BinaryVector</span>, <span class="hljs-attr">dim</span>: <span class="hljs-variable constant_">VECTOR_DIM</span> },
  { <span class="hljs-attr">name</span>: <span class="hljs-string">&#x27;token_set&#x27;</span>, <span class="hljs-attr">data_type</span>: <span class="hljs-title class_">DataType</span>.<span class="hljs-property">VarChar</span>, <span class="hljs-attr">max_length</span>: <span class="hljs-number">1000</span> },
  { <span class="hljs-attr">name</span>: <span class="hljs-string">&#x27;document&#x27;</span>, <span class="hljs-attr">data_type</span>: <span class="hljs-title class_">DataType</span>.<span class="hljs-property">VarChar</span>, <span class="hljs-attr">max_length</span>: <span class="hljs-number">1000</span> },
];
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp"><span class="hljs-comment">// 256 × 64 = 16384 bits</span>
<span class="hljs-built_in">int</span> vectorDim = <span class="hljs-number">256</span> * <span class="hljs-number">64</span>;

CollectionSchema schema = <span class="hljs-keyword">new</span>()
{
    Fields =
    {
        <span class="hljs-keyword">new</span> FieldSchema(<span class="hljs-string">&quot;doc_id&quot;</span>, DataType.Int64, isPrimaryKey: <span class="hljs-literal">true</span>),
        <span class="hljs-keyword">new</span> FieldSchema(<span class="hljs-string">&quot;minhash_signature&quot;</span>, DataType.BinaryVector) { Dimension = vectorDim },
        FieldSchema.CreateVarchar(<span class="hljs-string">&quot;token_set&quot;</span>, <span class="hljs-number">1000</span>), <span class="hljs-comment">// required for refinement</span>
        FieldSchema.CreateVarchar(<span class="hljs-string">&quot;document&quot;</span>, <span class="hljs-number">1000</span>)
    }
};
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash">SCHEMA=<span class="hljs-string">&#x27;{
  &quot;autoId&quot;: false,
  &quot;enableDynamicField&quot;: false,
  &quot;fields&quot;: [
    {&quot;fieldName&quot;: &quot;doc_id&quot;, &quot;dataType&quot;: &quot;Int64&quot;, &quot;isPrimary&quot;: true},
    {&quot;fieldName&quot;: &quot;minhash_signature&quot;, &quot;dataType&quot;: &quot;BinaryVector&quot;, &quot;elementTypeParams&quot;: {&quot;dim&quot;: &quot;16384&quot;}},
    {&quot;fieldName&quot;: &quot;token_set&quot;, &quot;dataType&quot;: &quot;VarChar&quot;, &quot;elementTypeParams&quot;: {&quot;max_length&quot;: &quot;1000&quot;}},
    {&quot;fieldName&quot;: &quot;document&quot;, &quot;dataType&quot;: &quot;VarChar&quot;, &quot;elementTypeParams&quot;: {&quot;max_length&quot;: &quot;1000&quot;}}
  ]
}&#x27;</span>
<button class="copy-code-btn"></button></code></pre>
<h3 id="Build-index-parameters-and-create-collection" class="common-anchor-header">인덱스 매개변수 구성 및 컬렉션 생성<button data-href="#Build-index-parameters-and-create-collection" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h3><p>Jaccard 정밀 검색이 활성화된 상태에서 <code translate="no">MINHASH_LSH</code> 색인을 구축합니다:</p>
<div class="multipleCode">
   <a href="#python">Python</a>
 <a href="#java">   Java</a>
 <a href="#go">   Go</a>
 <a href="#rust">   Rust</a>
 <a href="#cpp">   C++</a>
 <a href="#javascript">   NodeJS</a>
 <a href="#csharp">   C#</a>
 <a href="#bash">   cURL</a>
</div>
<pre><code translate="no" class="language-python">index_params = client.prepare_index_params()
index_params.add_index(
    field_name=<span class="hljs-string">&quot;minhash_signature&quot;</span>,
    index_type=<span class="hljs-string">&quot;MINHASH_LSH&quot;</span>,
    metric_type=<span class="hljs-string">&quot;MHJACCARD&quot;</span>,
    params={
        <span class="hljs-string">&quot;mh_element_bit_width&quot;</span>: HASH_BIT_WIDTH,  <span class="hljs-comment"># Must match signature bit width</span>
        <span class="hljs-string">&quot;mh_lsh_band&quot;</span>: <span class="hljs-number">16</span>,                       <span class="hljs-comment"># Band count (256/16 = 16 hashes per band)</span>
        <span class="hljs-string">&quot;with_raw_data&quot;</span>: <span class="hljs-literal">True</span>                    <span class="hljs-comment"># Required for Jaccard refinement</span>
    }
)

client.create_collection(<span class="hljs-string">&quot;minhash_demo&quot;</span>, schema=schema, index_params=index_params)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-type">IndexParam</span> <span class="hljs-variable">indexParam</span> <span class="hljs-operator">=</span> IndexParam.builder()
        .fieldName(<span class="hljs-string">&quot;minhash_signature&quot;</span>)
        .indexType(IndexParam.IndexType.MINHASH_LSH)
        .metricType(IndexParam.MetricType.MHJACCARD)
        .extraParams(<span class="hljs-keyword">new</span> <span class="hljs-title class_">java</span>.util.HashMap&lt;String, Object&gt;() {{
            put(<span class="hljs-string">&quot;mh_element_bit_width&quot;</span>, <span class="hljs-number">64</span>);
            put(<span class="hljs-string">&quot;mh_lsh_band&quot;</span>, <span class="hljs-number">16</span>);
            put(<span class="hljs-string">&quot;with_raw_data&quot;</span>, <span class="hljs-literal">true</span>);
        }})
        .build();

client.createCollection(CreateCollectionReq.builder()
        .collectionName(<span class="hljs-string">&quot;minhash_demo&quot;</span>)
        .collectionSchema(schema)
        .indexParams(Collections.singletonList(indexParam))
        .build());
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go">idx := index.NewMinHashLSHIndex(entity.MHJACCARD, <span class="hljs-number">16</span>).
    WithElementBitWidth(<span class="hljs-number">64</span>).
    WithRawData(<span class="hljs-literal">true</span>)

err = client.CreateCollection(ctx, milvusclient.NewCreateCollectionOption(<span class="hljs-string">&quot;minhash_demo&quot;</span>, schema).
    WithIndexOptions(milvusclient.NewCreateIndexOption(<span class="hljs-string">&quot;minhash_demo&quot;</span>, <span class="hljs-string">&quot;minhash_signature&quot;</span>, idx)))
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
    log.Fatal(err)
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust"><span class="hljs-keyword">let</span> <span class="hljs-variable">index_param</span> = IndexParam::<span class="hljs-title function_ invoke__">new</span>()
    .<span class="hljs-title function_ invoke__">field_name</span>(<span class="hljs-string">&quot;minhash_signature&quot;</span>)
    .<span class="hljs-title function_ invoke__">index_type</span>(IndexType::MinhashLsh)
    .<span class="hljs-title function_ invoke__">metric_type</span>(MetricType::MhJaccard)
    .<span class="hljs-title function_ invoke__">extra_params</span>(HashMap::<span class="hljs-title function_ invoke__">from</span>([
        (<span class="hljs-string">&quot;mh_element_bit_width&quot;</span>.<span class="hljs-title function_ invoke__">into</span>(), <span class="hljs-string">&quot;64&quot;</span>.<span class="hljs-title function_ invoke__">into</span>()),
        (<span class="hljs-string">&quot;mh_lsh_band&quot;</span>.<span class="hljs-title function_ invoke__">into</span>(), <span class="hljs-string">&quot;16&quot;</span>.<span class="hljs-title function_ invoke__">into</span>()),
        (<span class="hljs-string">&quot;with_raw_data&quot;</span>.<span class="hljs-title function_ invoke__">into</span>(), <span class="hljs-string">&quot;true&quot;</span>.<span class="hljs-title function_ invoke__">into</span>()),
    ]));

client
    .<span class="hljs-title function_ invoke__">create_collection</span>(
        CreateCollectionRequest::<span class="hljs-title function_ invoke__">builder</span>()
            .<span class="hljs-title function_ invoke__">collection_name</span>(<span class="hljs-string">&quot;minhash_demo&quot;</span>)
            .<span class="hljs-title function_ invoke__">schema</span>(schema)
            .<span class="hljs-title function_ invoke__">index_param</span>(index_param)
            .<span class="hljs-title function_ invoke__">build</span>()?,
    )
    .<span class="hljs-keyword">await</span>?;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp"><span class="hljs-function">milvus::IndexDesc <span class="hljs-title">index_vector</span><span class="hljs-params">(<span class="hljs-string">&quot;minhash_signature&quot;</span>, <span class="hljs-string">&quot;&quot;</span>, milvus::IndexType::MINHASH_LSH, milvus::MetricType::MHJACCARD)</span></span>;
index_vector.<span class="hljs-built_in">AddExtraParam</span>(<span class="hljs-string">&quot;mh_element_bit_width&quot;</span>, <span class="hljs-string">&quot;64&quot;</span>);
index_vector.<span class="hljs-built_in">AddExtraParam</span>(<span class="hljs-string">&quot;mh_lsh_band&quot;</span>, <span class="hljs-string">&quot;16&quot;</span>);
index_vector.<span class="hljs-built_in">AddExtraParam</span>(<span class="hljs-string">&quot;with_raw_data&quot;</span>, <span class="hljs-string">&quot;true&quot;</span>);

<span class="hljs-keyword">auto</span> status = client-&gt;<span class="hljs-built_in">CreateCollection</span>(milvus::<span class="hljs-built_in">CreateCollectionRequest</span>()
                                .<span class="hljs-built_in">WithCollectionName</span>(<span class="hljs-string">&quot;minhash_demo&quot;</span>)
                                .<span class="hljs-built_in">WithCollectionSchema</span>(schema)
                                .<span class="hljs-built_in">AddIndex</span>(std::<span class="hljs-built_in">move</span>(index_vector)));
<span class="hljs-keyword">if</span> (!status.<span class="hljs-built_in">IsOk</span>()) {
    std::cout &lt;&lt; status.<span class="hljs-built_in">Message</span>() &lt;&lt; std::endl;
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-keyword">await</span> client.<span class="hljs-title function_">createCollection</span>({
  <span class="hljs-attr">collection_name</span>: <span class="hljs-string">&#x27;minhash_demo&#x27;</span>,
  <span class="hljs-attr">fields</span>: schema,
  <span class="hljs-attr">index_params</span>: [{
    <span class="hljs-attr">field_name</span>: <span class="hljs-string">&#x27;minhash_signature&#x27;</span>,
    <span class="hljs-attr">index_type</span>: <span class="hljs-string">&#x27;MINHASH_LSH&#x27;</span>,
    <span class="hljs-attr">metric_type</span>: <span class="hljs-string">&#x27;MHJACCARD&#x27;</span>,
    <span class="hljs-attr">params</span>: { <span class="hljs-attr">mh_element_bit_width</span>: <span class="hljs-number">64</span>, <span class="hljs-attr">mh_lsh_band</span>: <span class="hljs-number">16</span>, <span class="hljs-attr">with_raw_data</span>: <span class="hljs-literal">true</span> },
  }],
});
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp">IndexParam indexParam = <span class="hljs-keyword">new</span>(<span class="hljs-string">&quot;minhash_signature&quot;</span>, <span class="hljs-string">&quot;vector_index&quot;</span>, IndexType.MinHashLsh, MetricType.MhJaccard)
{
    ExtraParams =
    {
        [<span class="hljs-string">&quot;mh_element_bit_width&quot;</span>] = <span class="hljs-number">64</span>, <span class="hljs-comment">// Must match signature bit width</span>
        [<span class="hljs-string">&quot;mh_lsh_band&quot;</span>] = <span class="hljs-number">16</span>,          <span class="hljs-comment">// Band count (256/16 = 16 hashes per band)</span>
        [<span class="hljs-string">&quot;with_raw_data&quot;</span>] = <span class="hljs-literal">true</span>       <span class="hljs-comment">// Required for Jaccard refinement</span>
    }
};

<span class="hljs-keyword">await</span> client.CreateCollectionAsync(<span class="hljs-keyword">new</span> CreateCollectionReq
{
    CollectionName = <span class="hljs-string">&quot;minhash_demo&quot;</span>,
    Schema = schema,
    Indexes = [indexParam]
});
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash">curl --request POST \
--url <span class="hljs-string">&quot;<span class="hljs-variable">${CLUSTER_ENDPOINT}</span>/v2/vectordb/collections/create&quot;</span> \
--header <span class="hljs-string">&quot;Authorization: Bearer <span class="hljs-variable">${TOKEN}</span>&quot;</span> \
--header <span class="hljs-string">&quot;Content-Type: application/json&quot;</span> \
--header <span class="hljs-string">&quot;Request-Timeout: 10&quot;</span> \
--data <span class="hljs-string">&quot;{
    \&quot;collectionName\&quot;: \&quot;minhash_demo\&quot;,
    \&quot;schema\&quot;: <span class="hljs-variable">${SCHEMA}</span>,
    \&quot;indexParams\&quot;: [
        {
            \&quot;fieldName\&quot;: \&quot;minhash_signature\&quot;,
            \&quot;indexType\&quot;: \&quot;MINHASH_LSH\&quot;,
            \&quot;metricType\&quot;: \&quot;MHJACCARD\&quot;,
            \&quot;params\&quot;: {\&quot;mh_element_bit_width\&quot;: \&quot;64\&quot;, \&quot;mh_lsh_band\&quot;: \&quot;16\&quot;, \&quot;with_raw_data\&quot;: \&quot;true\&quot;}
        }
    ]
}&quot;</span>
<button class="copy-code-btn"></button></code></pre>
<p>인덱스 생성 매개변수에 대한 자세한 내용은 <a href="/docs/ko/minhash-lsh.md#Index-building-params">인덱스 생성 매개변수를</a> 참조하십시오.</p>
<h3 id="Insert-data" class="common-anchor-header">데이터 삽입<button data-href="#Insert-data" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h3><p>각 문서에 대해 다음을 준비합니다:</p>
<ul>
<li><p>바이너리 MinHash 서명</p></li>
<li><p>직렬화된 토큰 집합 문자열</p></li>
<li><p>(선택 사항) 원본 텍스트</p></li>
</ul>
<div class="multipleCode">
   <a href="#python">Python</a>
 <a href="#java">   Java</a>
 <a href="#go">   Go</a>
 <a href="#rust">   Rust</a>
 <a href="#cpp">   C++</a>
 <a href="#javascript">   NodeJS</a>
 <a href="#csharp">   C#</a>
 <a href="#bash">   cURL</a>
</div>
<pre><code translate="no" class="language-python">documents = [
    <span class="hljs-string">&quot;machine learning algorithms process data automatically&quot;</span>,
    <span class="hljs-string">&quot;deep learning uses neural networks to model patterns&quot;</span>
]

insert_data = []
<span class="hljs-keyword">for</span> i, doc <span class="hljs-keyword">in</span> <span class="hljs-built_in">enumerate</span>(documents):
    sig = generate_minhash_signature(doc)
    token_str = extract_token_set(doc)
    insert_data.append({
        <span class="hljs-string">&quot;doc_id&quot;</span>: i,
        <span class="hljs-string">&quot;minhash_signature&quot;</span>: sig,
        <span class="hljs-string">&quot;token_set&quot;</span>: token_str,
        <span class="hljs-string">&quot;document&quot;</span>: doc
    })

client.insert(<span class="hljs-string">&quot;minhash_demo&quot;</span>, insert_data)
client.flush(<span class="hljs-string">&quot;minhash_demo&quot;</span>)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-comment">// MinHash signatures (2048 bytes each) generated externally, e.g. via datasketch.</span>
<span class="hljs-comment">// `signatures[i]` corresponds to `documents[i]`.</span>
String[] documents = {
    <span class="hljs-string">&quot;machine learning algorithms process data automatically&quot;</span>,
    <span class="hljs-string">&quot;deep learning uses neural networks to model patterns&quot;</span>
};
String[] tokenSets = {
    <span class="hljs-string">&quot;automatically learning data machine algorithms process&quot;</span>,
    <span class="hljs-string">&quot;learning uses deep neural networks to model patterns&quot;</span>
};
<span class="hljs-type">byte</span>[][] signatures = { signature0, signature1 };

<span class="hljs-type">Gson</span> <span class="hljs-variable">gson</span> <span class="hljs-operator">=</span> <span class="hljs-keyword">new</span> <span class="hljs-title class_">Gson</span>();
List&lt;JsonObject&gt; rows = <span class="hljs-keyword">new</span> <span class="hljs-title class_">ArrayList</span>&lt;&gt;();
<span class="hljs-keyword">for</span> (<span class="hljs-type">int</span> <span class="hljs-variable">i</span> <span class="hljs-operator">=</span> <span class="hljs-number">0</span>; i &lt; documents.length; i++) {
    <span class="hljs-type">JsonObject</span> <span class="hljs-variable">row</span> <span class="hljs-operator">=</span> <span class="hljs-keyword">new</span> <span class="hljs-title class_">JsonObject</span>();
    row.addProperty(<span class="hljs-string">&quot;doc_id&quot;</span>, i);
    row.add(<span class="hljs-string">&quot;minhash_signature&quot;</span>, gson.toJsonTree(signatures[i]));
    row.addProperty(<span class="hljs-string">&quot;token_set&quot;</span>, tokenSets[i]);
    row.addProperty(<span class="hljs-string">&quot;document&quot;</span>, documents[i]);
    rows.add(row);
}

client.insert(InsertReq.builder()
        .collectionName(<span class="hljs-string">&quot;minhash_demo&quot;</span>)
        .data(rows)
        .build());
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go"><span class="hljs-comment">// MinHash signatures (2048 bytes each) generated externally, e.g. via datasketch.</span>
<span class="hljs-comment">// `signatures[i]` corresponds to `documents[i]`.</span>
documents := []<span class="hljs-type">string</span>{
    <span class="hljs-string">&quot;machine learning algorithms process data automatically&quot;</span>,
    <span class="hljs-string">&quot;deep learning uses neural networks to model patterns&quot;</span>,
}
tokenSets := []<span class="hljs-type">string</span>{
    <span class="hljs-string">&quot;automatically learning data machine algorithms process&quot;</span>,
    <span class="hljs-string">&quot;learning uses deep neural networks to model patterns&quot;</span>,
}
signatures := [][]<span class="hljs-type">byte</span>{signature0, signature1}

result, err := client.Insert(ctx, milvusclient.NewColumnBasedInsertOption(<span class="hljs-string">&quot;minhash_demo&quot;</span>).
    WithInt64Column(<span class="hljs-string">&quot;doc_id&quot;</span>, []<span class="hljs-type">int64</span>{<span class="hljs-number">0</span>, <span class="hljs-number">1</span>}).
    WithColumns(
        column.NewColumnBinaryVector(<span class="hljs-string">&quot;minhash_signature&quot;</span>, <span class="hljs-number">16384</span>, signatures),
        column.NewColumnVarChar(<span class="hljs-string">&quot;token_set&quot;</span>, tokenSets),
        column.NewColumnVarChar(<span class="hljs-string">&quot;document&quot;</span>, documents),
    ))
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
    log.Fatal(err)
}
log.Println(<span class="hljs-string">&quot;insert count:&quot;</span>, result.InsertCount)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust"><span class="hljs-comment">// MinHash signatures (2048 bytes each) generated externally, e.g. via datasketch.</span>
<span class="hljs-comment">// `signatures[i]` corresponds to `documents[i]`.</span>
<span class="hljs-keyword">let</span> <span class="hljs-variable">documents</span> = [
    <span class="hljs-string">&quot;machine learning algorithms process data automatically&quot;</span>,
    <span class="hljs-string">&quot;deep learning uses neural networks to model patterns&quot;</span>,
];
<span class="hljs-keyword">let</span> <span class="hljs-variable">token_sets</span> = [
    <span class="hljs-string">&quot;automatically learning data machine algorithms process&quot;</span>,
    <span class="hljs-string">&quot;learning uses deep neural networks to model patterns&quot;</span>,
];
<span class="hljs-keyword">let</span> <span class="hljs-variable">signatures</span>: [<span class="hljs-type">Vec</span>&lt;<span class="hljs-type">u8</span>&gt;; <span class="hljs-number">2</span>] = [signature0, signature1];

<span class="hljs-keyword">for</span> <span class="hljs-variable">i</span> <span class="hljs-keyword">in</span> <span class="hljs-number">0</span>..documents.<span class="hljs-title function_ invoke__">len</span>() {
    client
        .<span class="hljs-title function_ invoke__">insert</span>(
            InsertRequest::<span class="hljs-title function_ invoke__">builder</span>()
                .<span class="hljs-title function_ invoke__">collection_name</span>(<span class="hljs-string">&quot;minhash_demo&quot;</span>)
                .<span class="hljs-title function_ invoke__">row</span>(json!({
                    <span class="hljs-string">&quot;doc_id&quot;</span>: i,
                    <span class="hljs-string">&quot;minhash_signature&quot;</span>: signatures[i],
                    <span class="hljs-string">&quot;token_set&quot;</span>: token_sets[i],
                    <span class="hljs-string">&quot;document&quot;</span>: documents[i],
                }))
                .<span class="hljs-title function_ invoke__">build</span>()?,
        )
        .<span class="hljs-keyword">await</span>?;
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp"><span class="hljs-comment">// MinHash signatures (2048 bytes each) generated externally, e.g. via datasketch.</span>
<span class="hljs-comment">// `signatures[i]` corresponds to `documents[i]`.</span>
std::vector&lt;std::vector&lt;<span class="hljs-type">uint8_t</span>&gt;&gt; signatures = {signature0, signature1};

milvus::EntityRows data = {
    {{<span class="hljs-string">&quot;doc_id&quot;</span>, <span class="hljs-number">0</span>}, {<span class="hljs-string">&quot;minhash_signature&quot;</span>, signatures[<span class="hljs-number">0</span>]},
     {<span class="hljs-string">&quot;token_set&quot;</span>, <span class="hljs-string">&quot;automatically learning data machine algorithms process&quot;</span>},
     {<span class="hljs-string">&quot;document&quot;</span>, <span class="hljs-string">&quot;machine learning algorithms process data automatically&quot;</span>}},
    {{<span class="hljs-string">&quot;doc_id&quot;</span>, <span class="hljs-number">1</span>}, {<span class="hljs-string">&quot;minhash_signature&quot;</span>, signatures[<span class="hljs-number">1</span>]},
     {<span class="hljs-string">&quot;token_set&quot;</span>, <span class="hljs-string">&quot;learning uses deep neural networks to model patterns&quot;</span>},
     {<span class="hljs-string">&quot;document&quot;</span>, <span class="hljs-string">&quot;deep learning uses neural networks to model patterns&quot;</span>}},
};

milvus::InsertResponse response;
<span class="hljs-keyword">auto</span> status = client-&gt;<span class="hljs-built_in">Insert</span>(milvus::<span class="hljs-built_in">InsertRequest</span>()
                                .<span class="hljs-built_in">WithCollectionName</span>(<span class="hljs-string">&quot;minhash_demo&quot;</span>)
                                .<span class="hljs-built_in">WithRowsData</span>(std::<span class="hljs-built_in">move</span>(data)),
                             response);
<span class="hljs-keyword">if</span> (!status.<span class="hljs-built_in">IsOk</span>()) {
    std::cout &lt;&lt; status.<span class="hljs-built_in">Message</span>() &lt;&lt; std::endl;
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-comment">// MinHash signatures (2048 bytes each) generated externally, e.g. via datasketch.</span>
<span class="hljs-comment">// `signatures[i]` corresponds to `documents[i]`.</span>
<span class="hljs-keyword">const</span> documents = [
  <span class="hljs-string">&#x27;machine learning algorithms process data automatically&#x27;</span>,
  <span class="hljs-string">&#x27;deep learning uses neural networks to model patterns&#x27;</span>,
];
<span class="hljs-keyword">const</span> tokenSets = [
  <span class="hljs-string">&#x27;automatically learning data machine algorithms process&#x27;</span>,
  <span class="hljs-string">&#x27;learning uses deep neural networks to model patterns&#x27;</span>,
];
<span class="hljs-keyword">const</span> signatures = [signature0, signature1]; <span class="hljs-comment">// Buffer(2048) each</span>

<span class="hljs-keyword">const</span> rows = documents.<span class="hljs-title function_">map</span>(<span class="hljs-function">(<span class="hljs-params">doc, i</span>) =&gt;</span> ({
  <span class="hljs-attr">doc_id</span>: i,
  <span class="hljs-attr">minhash_signature</span>: signatures[i],
  <span class="hljs-attr">token_set</span>: tokenSets[i],
  <span class="hljs-attr">document</span>: doc,
}));

<span class="hljs-keyword">await</span> client.<span class="hljs-title function_">insert</span>({
  <span class="hljs-attr">collection_name</span>: <span class="hljs-string">&#x27;minhash_demo&#x27;</span>,
  <span class="hljs-attr">data</span>: rows,
});
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp"><span class="hljs-comment">// MinHash signatures (2048 bytes each) generated externally, e.g. via datasketch.</span>
<span class="hljs-comment">// `signatures[i]` corresponds to `documents[i]`.</span>
<span class="hljs-built_in">string</span>[] documents =
{
    <span class="hljs-string">&quot;machine learning algorithms process data automatically&quot;</span>,
    <span class="hljs-string">&quot;deep learning uses neural networks to model patterns&quot;</span>
};
<span class="hljs-built_in">string</span>[] tokenSets =
{
    <span class="hljs-string">&quot;automatically learning data machine algorithms process&quot;</span>,
    <span class="hljs-string">&quot;learning uses deep neural networks to model patterns&quot;</span>
};
ReadOnlyMemory&lt;<span class="hljs-built_in">byte</span>&gt;[] signatures = { signature0, signature1 }; <span class="hljs-comment">// 2048 bytes each</span>

<span class="hljs-keyword">await</span> client.InsertAsync(<span class="hljs-keyword">new</span> InsertReq
{
    CollectionName = <span class="hljs-string">&quot;minhash_demo&quot;</span>,
    ColumnsData =
    [
        FieldData.Create(<span class="hljs-string">&quot;doc_id&quot;</span>, <span class="hljs-keyword">new</span> <span class="hljs-built_in">long</span>[] { <span class="hljs-number">0</span>, <span class="hljs-number">1</span> }),
        <span class="hljs-keyword">new</span> BinaryVectorFieldData(<span class="hljs-string">&quot;minhash_signature&quot;</span>, signatures),
        FieldData.Create(<span class="hljs-string">&quot;token_set&quot;</span>, tokenSets),
        FieldData.Create(<span class="hljs-string">&quot;document&quot;</span>, documents)
    ]
});
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-comment"># MinHash signatures (2048 bytes each) generated externally, e.g. via datasketch,</span>
<span class="hljs-comment"># and base64-encoded for the REST insert.</span>
SIGNATURE_0=<span class="hljs-string">&quot;&lt;base64 of the 2048-byte MinHash signature&gt;&quot;</span>
SIGNATURE_1=<span class="hljs-string">&quot;&lt;base64 of the 2048-byte MinHash signature&gt;&quot;</span>

curl --request POST \
--url <span class="hljs-string">&quot;<span class="hljs-variable">${CLUSTER_ENDPOINT}</span>/v2/vectordb/entities/insert&quot;</span> \
--header <span class="hljs-string">&quot;Authorization: Bearer <span class="hljs-variable">${TOKEN}</span>&quot;</span> \
--header <span class="hljs-string">&quot;Content-Type: application/json&quot;</span> \
--header <span class="hljs-string">&quot;Request-Timeout: 10&quot;</span> \
--data <span class="hljs-string">&quot;{
    \&quot;collectionName\&quot;: \&quot;minhash_demo\&quot;,
    \&quot;data\&quot;: [
        {
            \&quot;doc_id\&quot;: 0,
            \&quot;minhash_signature\&quot;: \&quot;<span class="hljs-variable">${SIGNATURE_0}</span>\&quot;,
            \&quot;token_set\&quot;: \&quot;automatically learning data machine algorithms process\&quot;,
            \&quot;document\&quot;: \&quot;machine learning algorithms process data automatically\&quot;
        },
        {
            \&quot;doc_id\&quot;: 1,
            \&quot;minhash_signature\&quot;: \&quot;<span class="hljs-variable">${SIGNATURE_1}</span>\&quot;,
            \&quot;token_set\&quot;: \&quot;learning uses deep neural networks to model patterns\&quot;,
            \&quot;document\&quot;: \&quot;deep learning uses neural networks to model patterns\&quot;
        }
    ]
}&quot;</span>
<button class="copy-code-btn"></button></code></pre>
<h3 id="Perform-similarity-search" class="common-anchor-header">유사도 검색 수행<button data-href="#Perform-similarity-search" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h3><p>Milvus는 MinHash LSH를 사용한 두 가지 유사도 검색 모드를 지원합니다:</p>
<ul>
<li><p><strong>근사 검색</strong> — MinHash 시그니처와 LSH만을 사용하여 빠르지만 확률적인 결과를 제공합니다.</p></li>
<li><p><strong>정밀 검색</strong> — 정확도를 높이기 위해 원본 토큰 집합을 사용하여 Jaccard 유사도를 재계산합니다.</p></li>
</ul>
<h4 id="51-Prepare-the-query" class="common-anchor-header">5.1 쿼리 준비</h4><p>유사도 검색을 수행하려면 쿼리 문서에 대한 MinHash 시그니처를 생성해야 합니다. 이 시그니처는 데이터 삽입 시 사용된 것과 동일한 차원 및 인코딩 형식과 일치해야 합니다.</p>
<div class="multipleCode">
   <a href="#python">Python</a>
 <a href="#java">   Java</a>
 <a href="#go">   Go</a>
 <a href="#rust">   Rust</a>
 <a href="#cpp">   C++</a>
 <a href="#javascript">   NodeJS</a>
 <a href="#csharp">   C#</a>
 <a href="#bash">   cURL</a>
</div>
<pre><code translate="no" class="language-python">query_text = <span class="hljs-string">&quot;deep learning uses neural networks to model patterns&quot;</span>
query_sig = generate_minhash_signature(query_text)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-type">String</span> <span class="hljs-variable">queryText</span> <span class="hljs-operator">=</span> <span class="hljs-string">&quot;deep learning uses neural networks to model patterns&quot;</span>;
<span class="hljs-comment">// MinHash signature of the query text, generated externally (e.g., via datasketch).</span>
<span class="hljs-type">byte</span>[] querySignature = querySignatureBytes;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go">queryText := <span class="hljs-string">&quot;deep learning uses neural networks to model patterns&quot;</span>
<span class="hljs-comment">// MinHash signature of the query text, generated externally (e.g., via datasketch).</span>
querySignature := querySignatureBytes
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust"><span class="hljs-keyword">let</span> <span class="hljs-variable">query_text</span> = <span class="hljs-string">&quot;deep learning uses neural networks to model patterns&quot;</span>;
<span class="hljs-comment">// MinHash signature of the query text, generated externally (e.g., via datasketch).</span>
<span class="hljs-keyword">let</span> <span class="hljs-variable">query_signature</span>: <span class="hljs-type">Vec</span>&lt;<span class="hljs-type">u8</span>&gt; = query_signature_bytes;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp">std::string query_text = <span class="hljs-string">&quot;deep learning uses neural networks to model patterns&quot;</span>;
<span class="hljs-comment">// MinHash signature of the query text, generated externally (e.g., via datasketch).</span>
std::vector&lt;<span class="hljs-type">uint8_t</span>&gt; query_signature = query_signature_bytes;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-keyword">const</span> queryText = <span class="hljs-string">&#x27;deep learning uses neural networks to model patterns&#x27;</span>;
<span class="hljs-comment">// MinHash signature of the query text, generated externally (e.g., via datasketch).</span>
<span class="hljs-keyword">const</span> querySignature = querySignatureBytes; <span class="hljs-comment">// Buffer(2048)</span>
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp"><span class="hljs-built_in">string</span> queryText = <span class="hljs-string">&quot;deep learning uses neural networks to model patterns&quot;</span>;
<span class="hljs-comment">// MinHash signature of the query text, generated externally (e.g., via datasketch).</span>
<span class="hljs-built_in">byte</span>[] querySignature = querySignatureBytes; <span class="hljs-comment">// 2048 bytes</span>
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-comment"># MinHash signature of the query text, generated externally (e.g., via datasketch),</span>
<span class="hljs-comment"># and base64-encoded for the REST search request.</span>
QUERY_SIGNATURE=<span class="hljs-string">&quot;&lt;base64 of the query MinHash signature&gt;&quot;</span>

<span class="hljs-comment"># Load the collection before searching (REST does not auto-load).</span>
curl --request POST \
--url <span class="hljs-string">&quot;<span class="hljs-variable">${CLUSTER_ENDPOINT}</span>/v2/vectordb/collections/load&quot;</span> \
--header <span class="hljs-string">&quot;Authorization: Bearer <span class="hljs-variable">${TOKEN}</span>&quot;</span> \
--header <span class="hljs-string">&quot;Content-Type: application/json&quot;</span> \
--data <span class="hljs-string">&#x27;{&quot;collectionName&quot;: &quot;minhash_demo&quot;}&#x27;</span>
<button class="copy-code-btn"></button></code></pre>
<h4 id="52-Approximate-search-LSH-only" class="common-anchor-header">5.2 근사 검색 (LSH 전용)</h4><p>이 방법은 빠르고 확장성이 뛰어나지만, 근사한 일치 항목을 놓치거나 오탐이 발생할 수 있습니다:</p>
<div class="multipleCode">
   <a href="#python">Python</a>
 <a href="#java">   Java</a>
 <a href="#go">   Go</a>
 <a href="#rust">   Rust</a>
 <a href="#cpp">   C++</a>
 <a href="#javascript">   NodeJS</a>
 <a href="#csharp">   C#</a>
 <a href="#bash">   cURL</a>
</div>
<pre><code translate="no" class="language-python"><span class="highlighted-comment-line">search_params={</span>
<span class="highlighted-comment-line">    <span class="hljs-string">&quot;metric_type&quot;</span>: <span class="hljs-string">&quot;MHJACCARD&quot;</span>,</span>
<span class="highlighted-comment-line">    <span class="hljs-string">&quot;params&quot;</span>: {}</span>
<span class="highlighted-comment-line">}</span>

approx_results = client.search(
    collection_name=<span class="hljs-string">&quot;minhash_demo&quot;</span>,
    data=[query_sig],
    anns_field=<span class="hljs-string">&quot;minhash_signature&quot;</span>,
<span class="highlighted-wrapper-line">    search_params=search_params,</span>
    limit=<span class="hljs-number">3</span>,
    output_fields=[<span class="hljs-string">&quot;doc_id&quot;</span>, <span class="hljs-string">&quot;document&quot;</span>],
    consistency_level=<span class="hljs-string">&quot;Strong&quot;</span>
)

<span class="hljs-keyword">for</span> i, hit <span class="hljs-keyword">in</span> <span class="hljs-built_in">enumerate</span>(approx_results[<span class="hljs-number">0</span>]):
    sim = hit[<span class="hljs-string">&#x27;distance&#x27;</span>]
    <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;<span class="hljs-subst">{i+<span class="hljs-number">1</span>}</span>. Similarity: <span class="hljs-subst">{sim:<span class="hljs-number">.3</span>f}</span> | <span class="hljs-subst">{hit[<span class="hljs-string">&#x27;entity&#x27;</span>][<span class="hljs-string">&#x27;document&#x27;</span>]}</span>&quot;</span>)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-comment">// Approximate search (LSH-only): uses only MinHash signatures and LSH.</span>
<span class="hljs-type">SearchResp</span> <span class="hljs-variable">approxResp</span> <span class="hljs-operator">=</span> client.search(SearchReq.builder()
        .collectionName(<span class="hljs-string">&quot;minhash_demo&quot;</span>)
        .annsField(<span class="hljs-string">&quot;minhash_signature&quot;</span>)
        .data(Collections.singletonList(<span class="hljs-keyword">new</span> <span class="hljs-title class_">BinaryVec</span>(querySignature)))
        .metricType(IndexParam.MetricType.MHJACCARD)
        .searchParams(Collections.emptyMap())
        .limit(<span class="hljs-number">3</span>)
        .outputFields(Arrays.asList(<span class="hljs-string">&quot;doc_id&quot;</span>, <span class="hljs-string">&quot;document&quot;</span>))
        .build());

<span class="hljs-keyword">for</span> (SearchResp.SearchResult hit : approxResp.getSearchResults().get(<span class="hljs-number">0</span>)) {
    <span class="hljs-type">double</span> <span class="hljs-variable">sim</span> <span class="hljs-operator">=</span> hit.getScore();
    System.out.printf(<span class="hljs-string">&quot;Similarity: %.3f | %s%n&quot;</span>, sim, hit.getEntity().get(<span class="hljs-string">&quot;document&quot;</span>));
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go"><span class="hljs-comment">// Approximate search (LSH-only): uses only MinHash signatures and LSH.</span>
resultSets, err := client.Search(ctx, milvusclient.NewSearchOption(<span class="hljs-string">&quot;minhash_demo&quot;</span>, <span class="hljs-number">3</span>, []entity.Vector{entity.BinaryVector(querySignature)}).
    WithANNSField(<span class="hljs-string">&quot;minhash_signature&quot;</span>).
    WithAnnParam(index.NewMinHashLSHAnnParam()).
    WithOutputFields(<span class="hljs-string">&quot;doc_id&quot;</span>, <span class="hljs-string">&quot;document&quot;</span>))
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
    log.Fatal(err)
}
<span class="hljs-keyword">for</span> _, resultSet := <span class="hljs-keyword">range</span> resultSets {
    docCol := resultSet.GetColumn(<span class="hljs-string">&quot;document&quot;</span>)
    <span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; resultSet.ResultCount; i++ {
        doc, _ := docCol.GetAsString(i)
        log.Printf(<span class="hljs-string">&quot;Similarity: %.3f | %s&quot;</span>, resultSet.Scores[i], doc)
    }
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust"><span class="hljs-comment">// Approximate search (LSH-only): uses only MinHash signatures and LSH.</span>
<span class="hljs-keyword">let</span> <span class="hljs-variable">response</span> = client
    .<span class="hljs-title function_ invoke__">search</span>(
        SearchRequest::<span class="hljs-title function_ invoke__">builder</span>()
            .<span class="hljs-title function_ invoke__">collection_name</span>(<span class="hljs-string">&quot;minhash_demo&quot;</span>)
            .<span class="hljs-title function_ invoke__">vector_field</span>(<span class="hljs-string">&quot;minhash_signature&quot;</span>)
            .<span class="hljs-title function_ invoke__">vectors</span>(SearchVectors::<span class="hljs-title function_ invoke__">Binary</span>(<span class="hljs-built_in">vec!</span>[query_signature]))
            .<span class="hljs-title function_ invoke__">metric_type</span>(MetricType::MhJaccard)
            .<span class="hljs-title function_ invoke__">limit</span>(<span class="hljs-number">3</span>)
            .<span class="hljs-title function_ invoke__">output_fields</span>([<span class="hljs-string">&quot;doc_id&quot;</span>, <span class="hljs-string">&quot;document&quot;</span>])
            .<span class="hljs-title function_ invoke__">build</span>()?,
    )
    .<span class="hljs-keyword">await</span>?;

<span class="hljs-keyword">for</span> <span class="hljs-variable">result</span> <span class="hljs-keyword">in</span> response.<span class="hljs-title function_ invoke__">results</span>() {
    <span class="hljs-keyword">for</span> <span class="hljs-variable">row</span> <span class="hljs-keyword">in</span> result.<span class="hljs-title function_ invoke__">rows</span>()? {
        <span class="hljs-keyword">let</span> <span class="hljs-variable">entity</span> = row.<span class="hljs-title function_ invoke__">to_entity_row</span>()?;
        <span class="hljs-keyword">let</span> <span class="hljs-variable">sim</span> = entity.<span class="hljs-title function_ invoke__">get</span>(<span class="hljs-string">&quot;distance&quot;</span>).<span class="hljs-title function_ invoke__">unwrap_or_default</span>();
        <span class="hljs-built_in">println!</span>(<span class="hljs-string">&quot;{:?}&quot;</span>, entity);
    }
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp"><span class="hljs-comment">// Approximate search (LSH-only): uses only MinHash signatures and LSH.</span>
<span class="hljs-keyword">auto</span> request = milvus::<span class="hljs-built_in">SearchRequest</span>()
                    .<span class="hljs-built_in">WithCollectionName</span>(<span class="hljs-string">&quot;minhash_demo&quot;</span>)
                    .<span class="hljs-built_in">WithAnnsField</span>(<span class="hljs-string">&quot;minhash_signature&quot;</span>)
                    .<span class="hljs-built_in">WithMetricType</span>(milvus::MetricType::MHJACCARD)
                    .<span class="hljs-built_in">WithLimit</span>(<span class="hljs-number">3</span>)
                    .<span class="hljs-built_in">AddOutputField</span>(<span class="hljs-string">&quot;doc_id&quot;</span>)
                    .<span class="hljs-built_in">AddOutputField</span>(<span class="hljs-string">&quot;document&quot;</span>)
                    .<span class="hljs-built_in">AddBinaryVector</span>(query_signature);

milvus::SearchResponse response;
<span class="hljs-keyword">auto</span> status = client-&gt;<span class="hljs-built_in">Search</span>(request, response);
<span class="hljs-keyword">if</span> (!status.<span class="hljs-built_in">IsOk</span>()) {
    std::cout &lt;&lt; status.<span class="hljs-built_in">Message</span>() &lt;&lt; std::endl;
}

<span class="hljs-keyword">auto</span> search_results = response.<span class="hljs-built_in">Results</span>();
<span class="hljs-keyword">for</span> (<span class="hljs-keyword">auto</span>&amp; result : search_results.<span class="hljs-built_in">Results</span>()) {
    milvus::EntityRows rows;
    status = result.<span class="hljs-built_in">OutputRows</span>(rows);
    <span class="hljs-keyword">for</span> (<span class="hljs-type">const</span> <span class="hljs-keyword">auto</span>&amp; row : rows) {
        std::cout &lt;&lt; row &lt;&lt; std::endl;
    }
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-comment">// Approximate search (LSH-only): uses only MinHash signatures and LSH.</span>
<span class="hljs-keyword">const</span> approx_results = <span class="hljs-keyword">await</span> client.<span class="hljs-title function_">search</span>({
  <span class="hljs-attr">collection_name</span>: <span class="hljs-string">&#x27;minhash_demo&#x27;</span>,
  <span class="hljs-attr">data</span>: [querySignature],
  <span class="hljs-attr">anns_field</span>: <span class="hljs-string">&#x27;minhash_signature&#x27;</span>,
  <span class="hljs-attr">metric_type</span>: <span class="hljs-string">&#x27;MHJACCARD&#x27;</span>,
  <span class="hljs-attr">params</span>: {},
  <span class="hljs-attr">limit</span>: <span class="hljs-number">3</span>,
  <span class="hljs-attr">output_fields</span>: [<span class="hljs-string">&#x27;doc_id&#x27;</span>, <span class="hljs-string">&#x27;document&#x27;</span>],
  <span class="hljs-attr">consistency_level</span>: <span class="hljs-string">&#x27;Strong&#x27;</span>,
});
<span class="hljs-keyword">for</span> (<span class="hljs-keyword">const</span> hit <span class="hljs-keyword">of</span> approx_results.<span class="hljs-property">results</span>) {
  <span class="hljs-keyword">const</span> sim = hit.<span class="hljs-property">score</span>;
  <span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-string">`Similarity: <span class="hljs-subst">${sim.toFixed(<span class="hljs-number">3</span>)}</span> | <span class="hljs-subst">${hit.<span class="hljs-variable language_">document</span>}</span>`</span>);
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp"><span class="hljs-comment">// Approximate search (LSH-only): uses only MinHash signatures and LSH.</span>
SearchResp resp = <span class="hljs-keyword">await</span> client.SearchAsync(<span class="hljs-keyword">new</span> SearchReq
{
    CollectionName = <span class="hljs-string">&quot;minhash_demo&quot;</span>,
    VectorFieldName = <span class="hljs-string">&quot;minhash_signature&quot;</span>,
    BinaryVectors = [querySignature],
    MetricType = MetricType.MhJaccard,
    Limit = <span class="hljs-number">3</span>,
    Parameters = <span class="hljs-keyword">new</span> SearchParameters
    {
        OutputFields = { <span class="hljs-string">&quot;doc_id&quot;</span>, <span class="hljs-string">&quot;document&quot;</span> }
    }
});

<span class="hljs-keyword">for</span> (<span class="hljs-built_in">int</span> i = <span class="hljs-number">0</span>; i &lt; resp.Scores.Count; i++)
{
    Console.WriteLine(<span class="hljs-string">$&quot;<span class="hljs-subst">{i + <span class="hljs-number">1</span>}</span>. Similarity: <span class="hljs-subst">{resp.Scores[i]:F3}</span>&quot;</span>);
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-comment"># Approximate search (LSH-only): uses only MinHash signatures and LSH.</span>
curl --request POST \
--url <span class="hljs-string">&quot;<span class="hljs-variable">${CLUSTER_ENDPOINT}</span>/v2/vectordb/entities/search&quot;</span> \
--header <span class="hljs-string">&quot;Authorization: Bearer <span class="hljs-variable">${TOKEN}</span>&quot;</span> \
--header <span class="hljs-string">&quot;Content-Type: application/json&quot;</span> \
--header <span class="hljs-string">&quot;Request-Timeout: 10&quot;</span> \
--data <span class="hljs-string">&quot;{
    \&quot;collectionName\&quot;: \&quot;minhash_demo\&quot;,
    \&quot;data\&quot;: [\&quot;<span class="hljs-variable">${QUERY_SIGNATURE}</span>\&quot;],
    \&quot;annsField\&quot;: \&quot;minhash_signature\&quot;,
    \&quot;metricType\&quot;: \&quot;MHJACCARD\&quot;,
    \&quot;limit\&quot;: 3,
    \&quot;outputFields\&quot;: [\&quot;doc_id\&quot;, \&quot;document\&quot;]
}&quot;</span>
<button class="copy-code-btn"></button></code></pre>
<h4 id="53-Refined-search-recommended-for-accuracy" class="common-anchor-header">5.3 정밀 검색 (정확도 확보를 위해 권장):</h4><p>이 방법은 Milvus에 저장된 원본 토큰 집합을 사용하여 정확한 자카드(Jaccard) 비교를 가능하게 합니다. 속도는 약간 느리지만 품질이 중요한 작업에 권장됩니다:</p>
<div class="multipleCode">
   <a href="#python">Python</a>
 <a href="#java">   Java</a>
 <a href="#go">   Go</a>
 <a href="#rust">   Rust</a>
 <a href="#cpp">   C++</a>
 <a href="#javascript">   NodeJS</a>
 <a href="#csharp">   C#</a>
 <a href="#bash">   cURL</a>
</div>
<pre><code translate="no" class="language-python"><span class="highlighted-comment-line">search_params = {</span>
<span class="highlighted-comment-line">    <span class="hljs-string">&quot;metric_type&quot;</span>: <span class="hljs-string">&quot;MHJACCARD&quot;</span>,</span>
<span class="highlighted-comment-line">    <span class="hljs-string">&quot;params&quot;</span>: {</span>
<span class="highlighted-comment-line">        <span class="hljs-string">&quot;mh_search_with_jaccard&quot;</span>: <span class="hljs-literal">True</span>,  <span class="hljs-comment"># Enable real Jaccard computation</span></span>
<span class="highlighted-comment-line">        <span class="hljs-string">&quot;refine_k&quot;</span>: <span class="hljs-number">5</span>                    <span class="hljs-comment"># Refine top 5 candidates</span></span>
<span class="highlighted-comment-line">    }</span>
<span class="highlighted-comment-line">}</span>

refined_results = client.search(
    collection_name=<span class="hljs-string">&quot;minhash_demo&quot;</span>,
    data=[query_sig],
    anns_field=<span class="hljs-string">&quot;minhash_signature&quot;</span>,
<span class="highlighted-wrapper-line">    search_params=search_params,</span>
    limit=<span class="hljs-number">3</span>,
    output_fields=[<span class="hljs-string">&quot;doc_id&quot;</span>, <span class="hljs-string">&quot;document&quot;</span>],
    consistency_level=<span class="hljs-string">&quot;Strong&quot;</span>
)

<span class="hljs-keyword">for</span> i, hit <span class="hljs-keyword">in</span> <span class="hljs-built_in">enumerate</span>(refined_results[<span class="hljs-number">0</span>]):
    sim = hit[<span class="hljs-string">&#x27;distance&#x27;</span>]
    <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;<span class="hljs-subst">{i+<span class="hljs-number">1</span>}</span>. Similarity: <span class="hljs-subst">{sim:<span class="hljs-number">.3</span>f}</span> | <span class="hljs-subst">{hit[<span class="hljs-string">&#x27;entity&#x27;</span>][<span class="hljs-string">&#x27;document&#x27;</span>]}</span>&quot;</span>)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-comment">// Refined search: re-computes the exact Jaccard similarity on the candidates.</span>
<span class="hljs-type">SearchResp</span> <span class="hljs-variable">refinedResp</span> <span class="hljs-operator">=</span> client.search(SearchReq.builder()
        .collectionName(<span class="hljs-string">&quot;minhash_demo&quot;</span>)
        .annsField(<span class="hljs-string">&quot;minhash_signature&quot;</span>)
        .data(Collections.singletonList(<span class="hljs-keyword">new</span> <span class="hljs-title class_">BinaryVec</span>(querySignature)))
        .metricType(IndexParam.MetricType.MHJACCARD)
        .searchParams(<span class="hljs-keyword">new</span> <span class="hljs-title class_">java</span>.util.HashMap&lt;String, Object&gt;() {{
            put(<span class="hljs-string">&quot;mh_search_with_jaccard&quot;</span>, <span class="hljs-literal">true</span>);
            put(<span class="hljs-string">&quot;refine_k&quot;</span>, <span class="hljs-number">5</span>);
        }})
        .limit(<span class="hljs-number">3</span>)
        .outputFields(Arrays.asList(<span class="hljs-string">&quot;doc_id&quot;</span>, <span class="hljs-string">&quot;document&quot;</span>))
        .build());

<span class="hljs-keyword">for</span> (SearchResp.SearchResult hit : refinedResp.getSearchResults().get(<span class="hljs-number">0</span>)) {
    <span class="hljs-type">double</span> <span class="hljs-variable">sim</span> <span class="hljs-operator">=</span> hit.getScore();
    System.out.printf(<span class="hljs-string">&quot;Similarity: %.3f | %s%n&quot;</span>, sim, hit.getEntity().get(<span class="hljs-string">&quot;document&quot;</span>));
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go"><span class="hljs-comment">// Refined search: re-computes the exact Jaccard similarity on the candidates.</span>
resultSets, err := client.Search(ctx, milvusclient.NewSearchOption(<span class="hljs-string">&quot;minhash_demo&quot;</span>, <span class="hljs-number">3</span>, []entity.Vector{entity.BinaryVector(querySignature)}).
    WithANNSField(<span class="hljs-string">&quot;minhash_signature&quot;</span>).
    WithSearchParam(<span class="hljs-string">&quot;params&quot;</span>, <span class="hljs-string">`{&quot;mh_search_with_jaccard&quot;:true,&quot;refine_k&quot;:5}`</span>).
    WithOutputFields(<span class="hljs-string">&quot;doc_id&quot;</span>, <span class="hljs-string">&quot;document&quot;</span>))
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
    log.Fatal(err)
}
<span class="hljs-keyword">for</span> _, resultSet := <span class="hljs-keyword">range</span> resultSets {
    docCol := resultSet.GetColumn(<span class="hljs-string">&quot;document&quot;</span>)
    <span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; resultSet.ResultCount; i++ {
        doc, _ := docCol.GetAsString(i)
        log.Printf(<span class="hljs-string">&quot;Similarity: %.3f | %s&quot;</span>, resultSet.Scores[i], doc)
    }
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust"><span class="hljs-comment">// Refined search: re-computes the exact Jaccard similarity on the candidates.</span>
<span class="hljs-comment">// The JSON search params are passed under the &quot;params&quot; key (mirrors the Go SDK).</span>
<span class="hljs-keyword">let</span> <span class="hljs-keyword">mut </span><span class="hljs-variable">extra_params</span> = std::collections::HashMap::<span class="hljs-title function_ invoke__">new</span>();
extra_params.<span class="hljs-title function_ invoke__">insert</span>(<span class="hljs-string">&quot;params&quot;</span>.<span class="hljs-title function_ invoke__">to_string</span>(), <span class="hljs-string">r#&quot;{&quot;mh_search_with_jaccard&quot;:true,&quot;refine_k&quot;:5}&quot;#</span>.<span class="hljs-title function_ invoke__">to_string</span>());

<span class="hljs-keyword">let</span> <span class="hljs-variable">response</span> = client
    .<span class="hljs-title function_ invoke__">search</span>(
        SearchRequest::<span class="hljs-title function_ invoke__">builder</span>()
            .<span class="hljs-title function_ invoke__">collection_name</span>(<span class="hljs-string">&quot;minhash_demo&quot;</span>)
            .<span class="hljs-title function_ invoke__">vector_field</span>(<span class="hljs-string">&quot;minhash_signature&quot;</span>)
            .<span class="hljs-title function_ invoke__">vectors</span>(SearchVectors::<span class="hljs-title function_ invoke__">Binary</span>(<span class="hljs-built_in">vec!</span>[query_signature]))
            .<span class="hljs-title function_ invoke__">metric_type</span>(MetricType::MhJaccard)
            .<span class="hljs-title function_ invoke__">limit</span>(<span class="hljs-number">3</span>)
            .<span class="hljs-title function_ invoke__">output_fields</span>([<span class="hljs-string">&quot;doc_id&quot;</span>, <span class="hljs-string">&quot;document&quot;</span>])
            .<span class="hljs-title function_ invoke__">extra_params</span>(extra_params)
            .<span class="hljs-title function_ invoke__">build</span>()?,
    )
    .<span class="hljs-keyword">await</span>?;

<span class="hljs-keyword">for</span> <span class="hljs-variable">result</span> <span class="hljs-keyword">in</span> response.<span class="hljs-title function_ invoke__">results</span>() {
    <span class="hljs-keyword">for</span> <span class="hljs-variable">row</span> <span class="hljs-keyword">in</span> result.<span class="hljs-title function_ invoke__">rows</span>()? {
        <span class="hljs-keyword">let</span> <span class="hljs-variable">entity</span> = row.<span class="hljs-title function_ invoke__">to_entity_row</span>()?;
        <span class="hljs-built_in">println!</span>(<span class="hljs-string">&quot;{:?}&quot;</span>, entity);
    }
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp"><span class="hljs-comment">// Refined search: re-computes the exact Jaccard similarity on the candidates.</span>
<span class="hljs-keyword">auto</span> request = milvus::<span class="hljs-built_in">SearchRequest</span>()
                    .<span class="hljs-built_in">WithCollectionName</span>(<span class="hljs-string">&quot;minhash_demo&quot;</span>)
                    .<span class="hljs-built_in">WithAnnsField</span>(<span class="hljs-string">&quot;minhash_signature&quot;</span>)
                    .<span class="hljs-built_in">WithMetricType</span>(milvus::MetricType::MHJACCARD)
                    .<span class="hljs-built_in">WithExtraParams</span>({{<span class="hljs-string">&quot;mh_search_with_jaccard&quot;</span>, <span class="hljs-string">&quot;true&quot;</span>}, {<span class="hljs-string">&quot;refine_k&quot;</span>, <span class="hljs-string">&quot;5&quot;</span>}})
                    .<span class="hljs-built_in">WithLimit</span>(<span class="hljs-number">3</span>)
                    .<span class="hljs-built_in">AddOutputField</span>(<span class="hljs-string">&quot;doc_id&quot;</span>)
                    .<span class="hljs-built_in">AddOutputField</span>(<span class="hljs-string">&quot;document&quot;</span>)
                    .<span class="hljs-built_in">AddBinaryVector</span>(query_signature);

milvus::SearchResponse response;
<span class="hljs-keyword">auto</span> status = client-&gt;<span class="hljs-built_in">Search</span>(request, response);
<span class="hljs-keyword">if</span> (!status.<span class="hljs-built_in">IsOk</span>()) {
    std::cout &lt;&lt; status.<span class="hljs-built_in">Message</span>() &lt;&lt; std::endl;
}

<span class="hljs-keyword">auto</span> search_results = response.<span class="hljs-built_in">Results</span>();
<span class="hljs-keyword">for</span> (<span class="hljs-keyword">auto</span>&amp; result : search_results.<span class="hljs-built_in">Results</span>()) {
    milvus::EntityRows rows;
    status = result.<span class="hljs-built_in">OutputRows</span>(rows);
    <span class="hljs-keyword">for</span> (<span class="hljs-type">const</span> <span class="hljs-keyword">auto</span>&amp; row : rows) {
        std::cout &lt;&lt; row &lt;&lt; std::endl;
    }
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-comment">// Refined search: re-computes the exact Jaccard similarity on the candidates.</span>
<span class="hljs-keyword">const</span> refined_results = <span class="hljs-keyword">await</span> client.<span class="hljs-title function_">search</span>({
  <span class="hljs-attr">collection_name</span>: <span class="hljs-string">&#x27;minhash_demo&#x27;</span>,
  <span class="hljs-attr">data</span>: [querySignature],
  <span class="hljs-attr">anns_field</span>: <span class="hljs-string">&#x27;minhash_signature&#x27;</span>,
  <span class="hljs-attr">metric_type</span>: <span class="hljs-string">&#x27;MHJACCARD&#x27;</span>,
  <span class="hljs-attr">params</span>: {
    <span class="hljs-attr">mh_search_with_jaccard</span>: <span class="hljs-literal">true</span>,
    <span class="hljs-attr">refine_k</span>: <span class="hljs-number">5</span>,
  },
  <span class="hljs-attr">limit</span>: <span class="hljs-number">3</span>,
  <span class="hljs-attr">output_fields</span>: [<span class="hljs-string">&#x27;doc_id&#x27;</span>, <span class="hljs-string">&#x27;document&#x27;</span>],
  <span class="hljs-attr">consistency_level</span>: <span class="hljs-string">&#x27;Strong&#x27;</span>,
});
<span class="hljs-keyword">for</span> (<span class="hljs-keyword">const</span> hit <span class="hljs-keyword">of</span> refined_results.<span class="hljs-property">results</span>) {
  <span class="hljs-keyword">const</span> sim = hit.<span class="hljs-property">score</span>;
  <span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-string">`Similarity: <span class="hljs-subst">${sim.toFixed(<span class="hljs-number">3</span>)}</span> | <span class="hljs-subst">${hit.<span class="hljs-variable language_">document</span>}</span>`</span>);
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp"><span class="hljs-comment">// Refined search: re-computes the exact Jaccard similarity on the candidates.</span>
<span class="hljs-comment">// The JSON search params are passed under the &quot;params&quot; key (mirrors the Go SDK).</span>
<span class="hljs-keyword">var</span> searchParams = <span class="hljs-keyword">new</span> SearchParameters
{
    OutputFields = { <span class="hljs-string">&quot;doc_id&quot;</span>, <span class="hljs-string">&quot;document&quot;</span> }
};
searchParams.ExtraParameters[<span class="hljs-string">&quot;params&quot;</span>] = <span class="hljs-string">&quot;{\&quot;mh_search_with_jaccard\&quot;:true,\&quot;refine_k\&quot;:5}&quot;</span>;

SearchResp resp = <span class="hljs-keyword">await</span> client.SearchAsync(<span class="hljs-keyword">new</span> SearchReq
{
    CollectionName = <span class="hljs-string">&quot;minhash_demo&quot;</span>,
    BinaryVectors = [querySignature],
    VectorFieldName = <span class="hljs-string">&quot;minhash_signature&quot;</span>,
    MetricType = MetricType.MhJaccard,
    Limit = <span class="hljs-number">3</span>,
    Parameters = searchParams
});

<span class="hljs-keyword">for</span> (<span class="hljs-built_in">int</span> i = <span class="hljs-number">0</span>; i &lt; resp.Scores.Count; i++)
{
    Console.WriteLine(<span class="hljs-string">$&quot;<span class="hljs-subst">{i + <span class="hljs-number">1</span>}</span>. Similarity: <span class="hljs-subst">{resp.Scores[i]:F3}</span>&quot;</span>);
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-comment"># The REST API accepts only numeric values in search `params`, so the boolean</span>
<span class="hljs-comment"># `mh_search_with_jaccard` cannot be expressed. Use the approximate LSH search</span>
<span class="hljs-comment"># (refined Jaccard search is available via the SDKs).</span>
curl --request POST \
--url <span class="hljs-string">&quot;<span class="hljs-variable">${CLUSTER_ENDPOINT}</span>/v2/vectordb/entities/search&quot;</span> \
--header <span class="hljs-string">&quot;Authorization: Bearer <span class="hljs-variable">${TOKEN}</span>&quot;</span> \
--header <span class="hljs-string">&quot;Content-Type: application/json&quot;</span> \
--header <span class="hljs-string">&quot;Request-Timeout: 10&quot;</span> \
--data <span class="hljs-string">&quot;{
    \&quot;collectionName\&quot;: \&quot;minhash_demo\&quot;,
    \&quot;data\&quot;: [\&quot;<span class="hljs-variable">${QUERY_SIGNATURE}</span>\&quot;],
    \&quot;annsField\&quot;: \&quot;minhash_signature\&quot;,
    \&quot;metricType\&quot;: \&quot;MHJACCARD\&quot;,
    \&quot;limit\&quot;: 3,
    \&quot;outputFields\&quot;: [\&quot;doc_id\&quot;, \&quot;document\&quot;]
}&quot;</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="Index-params" class="common-anchor-header">인덱스 매개변수<button data-href="#Index-params" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h2><p>이 섹션에서는 인덱스를 구축하고 인덱스를 대상으로 검색을 수행하는 데 사용되는 매개변수에 대한 개요를 제공합니다.</p>
<h3 id="Index-building-params" class="common-anchor-header">인덱스 구축 매개변수<button data-href="#Index-building-params" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h3><p>다음 표는 <a href="/docs/ko/minhash-lsh.md#Build-index-parameters-and-create-collection">인덱스를 생성할</a> 때 <code translate="no">params</code> 에서 구성할 수 있는 매개변수를 나열합니다.</p>
<table>
   <tr>
     <th><p>매개변수</p></th>
     <th><p>설명</p></th>
     <th><p>값 범위</p></th>
     <th><p>조정 권장 사항</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">mh_element_bit_width</code></p></td>
     <td><p>MinHash 서명 내 각 해시 값의 비트 폭입니다. 8의 배수여야 합니다.</p></td>
     <td><p>8, 16, 32, 64</p></td>
     <td><p>균형 잡힌 성능과 정확도를 얻으려면 <code translate="no">32</code> 를 사용하십시오. 대용량 데이터 세트에서 더 높은 정밀도를 얻으려면 <code translate="no">64</code> 를 사용하십시오. 허용 가능한 수준의 정확도 손실을 감수하고 메모리를 절약하려면 <code translate="no">16</code> 를 사용하십시오.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">mh_lsh_band</code></p></td>
     <td><p>LSH를 위해 MinHash 서명을 분할할 밴드 수입니다. 리콜과 성능 간의 균형을 조절합니다.</p></td>
     <td><p>[1, <em>서명 길이</em>]</p></td>
     <td><p>128차원 시그니처의 경우: 32개 밴드(밴드당 4개 값)로 시작합니다. 리콜을 높이려면 64로 늘리고, 성능을 높이려면 16으로 줄이십시오. 시그니처 길이를 균등하게 분할해야 합니다.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">mh_lsh_code_in_mem</code></p></td>
     <td><p>LSH 해시 코드를 익명 메모리(<code translate="no">true</code>)에 저장할지, 아니면 메모리 매핑(<code translate="no">false</code>)을 사용할지 여부를 지정합니다.</p></td>
     <td><p>true, false</p></td>
     <td><p>대용량 데이터셋(100만 세트 이상)의 경우 메모리 사용량을 줄이기 위해 <code translate="no">false</code> 를 사용합니다. 최대 검색 속도가 필요한 소규모 데이터셋의 경우 <code translate="no">true</code> 를 사용합니다.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">mh_lsh_shared_bloom_filter</code></p></td>
     <td><p>모든 LSH 밴드가 밴드당 하나의 블룸 필터(<code translate="no">false</code>)를 사용하는 대신, 하나의 블룸 필터(<code translate="no">true</code>)를 공유할지 여부입니다. 하나의 필터를 공유하면 밴드 수에 비례하여 블룸 필터가 사용하는 메모리가 줄어듭니다. 인덱스가 로드될 때 적용됩니다.</p></td>
     <td><p>true, false</p><p><strong>기본값</strong>: <code translate="no">false</code></p></td>
     <td><p>밴드 수가 많은 대규모 데이터 세트의 경우 <code translate="no">true</code> 로 설정하여 블룸 필터가 사용하는 메모리를 줄이십시오. 소규모 데이터 세트에서 조회 오버헤드를 줄이려면 기본값인 <code translate="no">false</code> 를 유지하십시오.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">mh_lsh_aligned_block_size</code></p></td>
     <td><p>인덱스 파일을 작성할 때 LSH 밴드 데이터를 구성하는 데 사용되는 블록 크기(바이트 단위). 인덱스의 디스크 상 데이터 형식을 결정합니다.</p></td>
     <td><p>[4096, <em>int_max</em>]</p><p><strong>기본값</strong>: <code translate="no">4096</code></p></td>
     <td><p>기본값 <code translate="no">4096</code> 을 유지하면 인덱스 파일이 4KB 저장소 페이지 크기에 맞춰 정렬됩니다. 더 큰 값을 설정하면 인덱스 파일 크기가 커지는 대신 부분 페이지 읽기 횟수를 줄일 수 있습니다.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">with_raw_data</code></p></td>
     <td><p>정밀도 향상을 위해 LSH 코드와 함께 원본 MinHash 시그니처를 저장할지 여부.</p></td>
     <td><p>true, false</p></td>
     <td><p>높은 정밀도가 필요하고 저장 공간이 허용되는 경우 <code translate="no">true</code> 를 사용합니다. 정확도를 약간 낮추는 대신 저장 오버헤드를 최소화하려면 <code translate="no">false</code> 를 사용합니다.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">mh_lsh_bloom_false_positive_prob</code></p></td>
     <td><p>LSH 버킷 최적화에 사용되는 블룸 필터의 오탐지 확률입니다.</p></td>
     <td><p>[0.0, 1.0]</p><p><strong>기본값</strong>: <code translate="no">0.01</code></p></td>
     <td><p>메모리 사용량과 정확도의 균형을 맞추려면 <code translate="no">0.01</code> 를 사용하십시오. 값이 낮을수록(<code translate="no">0.001</code>) 오탐 확률은 줄어들지만 메모리 사용량은 증가합니다. 값이 높을수록(<code translate="no">0.05</code>) 메모리를 절약할 수 있지만 정밀도가 떨어질 수 있습니다.</p></td>
   </tr>
</table>
<h3 id="Index-specific-search-params" class="common-anchor-header">인덱스별 검색 매개변수<button data-href="#Index-specific-search-params" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h3><p>다음 표는 <a href="/docs/ko/minhash-lsh.md#Perform-similarity-search">인덱스에서 검색할</a> 때 <code translate="no">search_params.params</code> 에서 구성할 수 있는 매개변수를 나열합니다.</p>
<table>
   <tr>
     <th><p>매개변수</p></th>
     <th><p>설명</p></th>
     <th><p>값 범위</p></th>
     <th><p>조정 권장 사항</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">mh_search_with_jaccard</code></p></td>
     <td><p>정밀 검색을 위해 후보 결과에 대해 정확한 Jaccard 유사도 계산을 수행할지 여부.</p></td>
     <td><p>true, false</p></td>
     <td><p>높은 정밀도가 필요한 애플리케이션(예: 중복 제거)의 경우 ` <code translate="no">true</code> `를 사용하십시오. 약간의 정확도 손실이 허용되는 경우, 더 빠른 근사 검색을 위해 ` <code translate="no">false</code> `를 사용하십시오.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine_k</code></p></td>
     <td><p>Jaccard 정제 전에 검색할 후보의 수입니다. 이 설정은 <code translate="no">mh_search_with_jaccard</code> 가 <code translate="no">true</code> 일 때만 유효합니다.</p></td>
     <td><p>[1, <em>int_max</em>]</p><p><strong>기본값</strong>: <code translate="no">1</code></p></td>
     <td><p>리콜과 성능의 균형을 잘 맞추려면 원하는 <em>top_k</em> 값의 2~5배로 설정하십시오. 값을 높이면 리콜은 향상되지만 계산 비용이 증가합니다.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">mh_lsh_batch_search</code></p></td>
     <td><p>동시에 여러 쿼리에 대한 일괄 최적화를 활성화할지 여부.</p></td>
     <td><p>true, false</p></td>
     <td><p>처리량을 높이기 위해 여러 쿼리를 동시에 검색할 때는 ` <code translate="no">true</code> `를 사용하십시오. 메모리 오버헤드를 줄이기 위해 단일 쿼리 시나리오에서는 ` <code translate="no">false</code> `를 사용하십시오.</p></td>
   </tr>
</table>
