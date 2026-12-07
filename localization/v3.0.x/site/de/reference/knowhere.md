---
id: knowhere.md
summary: Erfahren Sie mehr über Knowhere in Milvus.
title: Knowhere
---
<h1 id="Knowhere" class="common-anchor-header">Knowhere<button data-href="#Knowhere" class="anchor-icon" translate="no">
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
    </button></h1><p>In diesem Thema wird Knowhere vorgestellt, die zentrale Vektorausführungs-Engine von Milvus.</p>
<h2 id="Overview" class="common-anchor-header">Überblick<button data-href="#Overview" class="anchor-icon" translate="no">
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
    </button></h2><p>Knowhere ist die zentrale Vektorausführungs-Engine von Milvus, die mehrere Bibliotheken für die Vektorähnlichkeitssuche integriert, darunter <a href="https://github.com/facebookresearch/faiss">Faiss</a>, <a href="https://github.com/nmslib/hnswlib">Hnswlib</a> und <a href="https://github.com/spotify/annoy">Annoy</a>. Knowhere ist zudem für heterogenes Computing ausgelegt. Es steuert, auf welcher Hardware (CPU oder GPU) die Indizierung und Suchanfragen ausgeführt werden. Daher hat Knowhere seinen Namen – es weiß, wo die Operationen ausgeführt werden müssen. In zukünftigen Versionen werden weitere Hardwaretypen wie DPU und TPU unterstützt.</p>
<h2 id="Knowhere-in-the-Milvus-architecture" class="common-anchor-header">Knowhere in der Milvus-Architektur<button data-href="#Knowhere-in-the-Milvus-architecture" class="anchor-icon" translate="no">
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
    </button></h2><p>Die folgende Abbildung veranschaulicht die Position von Knowhere in der Milvus-Architektur.</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/knowhere_architecture.png" alt="Knowhere" class="doc-image" id="knowhere" /> 
   <span>Knowhere</span>
  
 </span></p>
<p>Die unterste Schicht bildet die Systemhardware. Darüber liegen die Indexbibliotheken von Drittanbietern. In der obersten Schicht interagiert Knowhere über CGO mit dem Index- und dem Abfrageknoten; CGO ermöglicht es Go-Paketen, C-Code aufzurufen.</p>
<h2 id="Knowhere-advantages" class="common-anchor-header">Vorteile von Knowhere<button data-href="#Knowhere-advantages" class="anchor-icon" translate="no">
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
    </button></h2><p>Im Folgenden sind die Vorteile von Knowhere gegenüber Faiss aufgeführt.</p>
<h4 id="Support-for-BitsetView" class="common-anchor-header">Unterstützung für BitsetView</h4><p>Milvus führt einen Bitset-Mechanismus ein, um „Soft-Deletion“ zu realisieren. Ein soft-gelöschter Vektor existiert weiterhin in der Datenbank, wird jedoch bei einer Vektorähnlichkeitssuche oder -abfrage nicht berücksichtigt.</p>
<p>Jedes Bit in einem Bitset entspricht einem indizierten Vektor. Ist ein Vektor im Bitset mit „1“ markiert, bedeutet dies, dass dieser Vektor „soft deleted“ ist und bei einer Vektorsuche nicht berücksichtigt wird. Der Bitset-Parameter wird auf alle in Knowhere verfügbaren Faiss-Indexabfrage-APIs angewendet, einschließlich CPU- und GPU-Indizes.</p>
<p>Weitere Informationen zum Bitset-Mechanismus finden Sie unter <a href="/docs/de/bitset.md">„bitset</a>“.</p>
<h4 id="Support-for-multiple-similarity-metrics-for-indexing-binary-vectors" class="common-anchor-header">Unterstützung mehrerer Ähnlichkeitsmetriken für die Indizierung binärer Vektoren</h4><p>Knowhere unterstützt <a href="/docs/de/metric.md#HAMMING-distance">Hamming</a>, <a href="/docs/de/metric.md#JACCARD-distance">Jaccard</a>, Tanimoto, Superstructure und Substructure. Jaccard und Tanimoto können zur Messung der Ähnlichkeit zwischen zwei Stichprobensätzen verwendet werden, während Superstructure und Substructure zur Messung der Ähnlichkeit chemischer Strukturen dienen.</p>
<h4 id="Support-for-AVX512-instruction-set" class="common-anchor-header">Unterstützung für den AVX512-Befehlssatz</h4><p>Neben <a href="https://en.wikipedia.org/wiki/AArch64">AArch64</a>, <a href="https://en.wikipedia.org/wiki/SSE4#SSE4.2">SSE4.2</a> und <a href="https://en.wikipedia.org/wiki/Advanced_Vector_Extensions">AVX2</a>, den bereits von Faiss unterstützten Befehlssätzen, unterstützt Knowhere auch <a href="https://en.wikipedia.org/wiki/AVX-512">AVX512</a>, wodurch <a href="https://milvus.io/blog/milvus-performance-AVX-512-vs-AVX2.md">sich die Leistung beim Erstellen von Indizes und bei Abfragen</a> im Vergleich zu AVX2 <a href="https://milvus.io/blog/milvus-performance-AVX-512-vs-AVX2.md">um 20 % bis 30 % verbessern</a> lässt.</p>
<h4 id="Automatic-SIMD-instruction-selection" class="common-anchor-header">Automatische Auswahl von SIMD-Befehlen</h4><p>Knowhere unterstützt den automatischen Aufruf der geeigneten SIMD-Befehle (z. B. SIMD SSE, AVX, AVX2 und AVX512) auf jedem CPU-Prozessor (sowohl auf lokalen als auch auf Cloud-Plattformen), sodass Nutzer das SIMD-Flag (z. B. „-msse4“) bei der Kompilierung nicht manuell angeben müssen.</p>
<p>Knowhere wurde durch eine Umgestaltung der Codebasis von Faiss entwickelt. Gemeinsame Funktionen (z. B. Ähnlichkeitsberechnungen), die auf SIMD-Beschleunigungen beruhen, wurden herausgelöst. Anschließend werden für jede Funktion vier Versionen (d. h. SSE, AVX, AVX2, AVX512) implementiert und jeweils in eine separate Quelldatei ausgelagert. Danach werden die Quelldateien einzeln mit dem entsprechenden SIMD-Flag kompiliert. Daher kann Knowhere zur Laufzeit automatisch die am besten geeigneten SIMD-Befehle basierend auf den aktuellen CPU-Flags auswählen und anschließend die richtigen Funktionszeiger mittels Hooking verknüpfen.</p>
<h4 id="Other-performance-optimization" class="common-anchor-header">Weitere Leistungsoptimierungen</h4><p>Lesen Sie <a href="https://www.cs.purdue.edu/homes/csjgwang/pubs/SIGMOD21_Milvus.pdf">„Milvus: Ein speziell entwickeltes Vektordaten-Managementsystem“</a>, um mehr über die Leistungsoptimierung von Knowhere zu erfahren.</p>
<h2 id="Knowhere-code-structure" class="common-anchor-header">Code-Struktur von Knowhere<button data-href="#Knowhere-code-structure" class="anchor-icon" translate="no">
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
    </button></h2><p>Die Berechnungen in Milvus umfassen hauptsächlich Vektor- und Skalaroperationen. Knowhere übernimmt ausschließlich die Operationen zur Vektorindizierung.</p>
<p>Ein Index ist eine von den ursprünglichen Vektordaten unabhängige Datenstruktur. Im Allgemeinen umfasst die Indizierung vier Schritte: Erstellen eines Index, Trainieren der Daten, Einfügen der Daten und Aufbau eines Index. In einigen KI-Anwendungen ist das Trainieren des Datensatzes von der Vektorsuche getrennt. Daten aus Datensätzen werden zunächst trainiert und anschließend zur Ähnlichkeitssuche in eine Vektordatenbank wie Milvus eingefügt. Beispielsweise unterscheiden die offenen Datensätze „sift1M“ und „sift1B“ zwischen Daten für das Training und Daten für den Test.</p>
<p>In Knowhere sind die Daten für das Training und für die Suche jedoch identisch. Knowhere trainiert alle Daten in einem <a href="https://milvus.io/blog/deep-dive-1-milvus-architecture-overview.md#Segments">Segment</a>, fügt anschließend alle trainierten Daten ein und erstellt einen Index dafür.</p>
<h4 id="DataObj-base-class" class="common-anchor-header"><code translate="no">DataObj</code>: Basisklasse</h4><p><code translate="no">DataObj</code> ist die Basisklasse aller Datenstrukturen in Knowhere. ` <code translate="no">Size()</code> ` ist die einzige virtuelle Methode in ` <code translate="no">DataObj</code>`. Die Klasse `Index` erbt von ` <code translate="no">DataObj</code> ` mit einem Feld namens „size_“. Die Klasse `Index` verfügt außerdem über zwei virtuelle Methoden: ` <code translate="no">Serialize()</code> ` und ` <code translate="no">Load()</code>`. Die von ` <code translate="no">Index</code> ` abgeleitete Klasse ` <code translate="no">VecIndex</code> ` ist die virtuelle Basisklasse für alle Vektorindizes. ` <code translate="no">VecIndex</code> ` stellt Methoden bereit, darunter ` <code translate="no">Train()</code>`, ` <code translate="no">Query()</code>`, ` <code translate="no">GetStatistics()</code>` und ` <code translate="no">ClearStatistics()</code>`.</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/Knowhere_base_classes.png" alt="base class" class="doc-image" id="base-class" /> 
   <span>Basisklasse</span>
  
 </span></p>
<p>Einige weitere Indextypen sind rechts in der obigen Abbildung aufgeführt.</p>
<ul>
<li><p>Der Faiss-Index verfügt über zwei Basisklassen: „ <code translate="no">FaissBaseIndex</code> “ für alle Indizes auf Gleitkomma-Vektoren und „ <code translate="no">FaissBaseBinaryIndex</code> “ für alle Indizes auf Binärvektoren.</p></li>
<li><p><code translate="no">GPUIndex</code> ist die Basisklasse für alle Faiss-GPU-Indizes.</p></li>
<li><p><code translate="no">OffsetBaseIndex</code> ist die Basisklasse für alle selbst entwickelten Indizes. Da in einer Indexdatei nur Vektor-IDs gespeichert werden, lässt sich die Dateigröße für 128-dimensionale Vektoren um zwei Größenordnungen reduzieren.</p></li>
</ul>
<h4 id="IDMAP-brute-force-search" class="common-anchor-header"><code translate="no">IDMAP</code>: Brute-Force-Suche</h4><p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/IDMAP.png" alt="IDMAP" class="doc-image" id="idmap" /> 
   <span>IDMAP</span>
  
 </span></p>
<p>Technisch gesehen ist „ <code translate="no">IDMAP</code> “ kein Index, sondern wird für die Brute-Force-Suche verwendet. Beim Einfügen von Vektoren in die Datenbank sind weder ein Datentraining noch eine Indexerstellung erforderlich. Die Suche erfolgt direkt anhand der eingefügten Vektordaten.</p>
<p>Aus Gründen der Code-Konsistenz erbt „ <code translate="no">IDMAP</code> “ jedoch ebenfalls von der Klasse „ <code translate="no">VecIndex</code> “ mit all ihren virtuellen Schnittstellen. Die Verwendung von „ <code translate="no">IDMAP</code> “ erfolgt wie bei anderen Indizes.</p>
<h4 id="IVF-indices" class="common-anchor-header">IVF-Indizes</h4><p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/IVF.png" alt="IVF" class="doc-image" id="ivf" /> 
   <span>IVF</span>
  
 </span></p>
<p>Die IVF-Indizes (Inverted File) werden am häufigsten verwendet. Die Klasse „ <code translate="no">IVF</code> “ leitet sich von „ <code translate="no">VecIndex</code> “ und „ <code translate="no">FaissBaseIndex</code> “ ab und erweitert diese um „ <code translate="no">IVFSQ</code> “ und „ <code translate="no">IVFPQ</code> “. „ <code translate="no">GPUIVF</code> “ leitet sich von „ <code translate="no">GPUIndex</code> “ und „ <code translate="no">IVF</code> “ ab. „ <code translate="no">GPUIVF</code> “ erweitert diese wiederum um „ <code translate="no">GPUIVFSQ</code> “ und „ <code translate="no">GPUIVFPQ</code> “.</p>
<p><code translate="no">IVFSQHybrid</code> ist ein selbst entwickelter Hybridindex. Ein grober Quantisierer wird auf der GPU ausgeführt, während die Suche im Bucket auf der CPU erfolgt. Dieser Indextyp kann das Auftreten von Speicherkopien zwischen CPU und GPU reduzieren, indem er die Rechenleistung der GPU nutzt. <code translate="no">IVFSQHybrid</code> weist dieselbe Recall-Rate wie <code translate="no">GPUIVFSQ</code> auf, bietet jedoch eine bessere Leistung.</p>
<p>Die Struktur der Basisklassen für binäre Indizes ist relativ einfach. <code translate="no">BinaryIDMAP</code> und <code translate="no">BinaryIVF</code> leiten sich von <code translate="no">FaissBaseBinaryIndex</code> und <code translate="no">VecIndex</code> ab.</p>
<h4 id="Third-party-indices" class="common-anchor-header">Indizes von Drittanbietern</h4><p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/third_party_index.png" alt="third-party indices" class="doc-image" id="third-party-indices" /> 
   <span>Indizes von Drittanbietern</span>
  
 </span></p>
<p>Derzeit werden neben Faiss nur zwei Arten von Indizes von Drittanbietern unterstützt: der baumbasierte Index „ <code translate="no">Annoy</code> “ und der graphenbasierte Index „ <code translate="no">HNSW</code> “. Diese beiden gängigen und häufig verwendeten Indizes von Drittanbietern leiten sich beide von „ <code translate="no">VecIndex</code> “ ab.</p>
<h2 id="Adding-indices-to-Knowhere" class="common-anchor-header">Indizes zu Knowhere hinzufügen<button data-href="#Adding-indices-to-Knowhere" class="anchor-icon" translate="no">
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
    </button></h2><p>Wenn Sie Knowhere neue Indizes hinzufügen möchten, können Sie zunächst auf vorhandene Indizes zurückgreifen:</p>
<ul>
<li><p>Um quantisierungsbasierte Indizes hinzuzufügen, lesen Sie <code translate="no">IVF_FLAT</code>.</p></li>
<li><p>Informationen zum Hinzufügen von graphbasierten Indizes finden Sie unter <code translate="no">HNSW</code>.</p></li>
<li><p>Um baumbasierte Indizes hinzuzufügen, lesen Sie bitte <code translate="no">Annoy</code>.</p></li>
</ul>
<p>Nachdem Sie den bestehenden Index referenziert haben, können Sie die folgenden Schritte ausführen, um einen neuen Index zu Knowhere hinzuzufügen.</p>
<ol>
<li><p>Fügen Sie den Namen des neuen Index in der Datei „ <code translate="no">IndexEnum</code> “ hinzu. Der Datentyp ist „string“.</p></li>
<li><p>Fügen Sie in der Datei „ <code translate="no">ConfAdapter.cpp</code> “ eine Datenvalidierungsprüfung für den neuen Index hinzu. Die Validierungsprüfung dient hauptsächlich dazu, die Parameter für das Datentraining und die Abfrage zu überprüfen.</p></li>
<li><p>Erstellen Sie eine neue Datei für den neuen Index. Die Basisklasse des neuen Index sollte „ <code translate="no">VecIndex</code> “ sowie die erforderliche virtuelle Schnittstelle „ <code translate="no">VecIndex</code> “ enthalten.</p></li>
<li><p>Fügen Sie die Logik zum Erstellen des neuen Index in „ <code translate="no">VecIndexFactory::CreateVecIndex()</code> “ hinzu.</p></li>
<li><p>Fügen Sie Unit-Tests im Verzeichnis „ <code translate="no">unittest</code> “ hinzu.</p></li>
</ol>
<h2 id="Whats-next" class="common-anchor-header">Was kommt als Nächstes?<button data-href="#Whats-next" class="anchor-icon" translate="no">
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
    </button></h2><p>Nachdem Sie gelernt haben, wie Knowhere in Milvus funktioniert, möchten Sie vielleicht auch:</p>
<ul>
<li><p>Sich über <a href="/docs/de/index.md">die verschiedenen Indiztypen</a> informieren, die <a href="/docs/de/index.md">Milvus unterstützt</a>.</p></li>
<li><p>Sich über <a href="/docs/de/bitset.md">den Bitset-Mechanismus</a> informieren.</p></li>
<li><p>Verstehen, <a href="/docs/de/data_processing.md">wie Daten</a> in Milvus <a href="/docs/de/data_processing.md">verarbeitet werden</a>.</p></li>
</ul>
