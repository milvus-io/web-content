---
id: install-pymilvus.md
label: Install PyMilvus
related_key: SDK
summary: Descubre cómo instalar el SDK de Python de Milvus.
title: Instalar el SDK de Python para Milvus
---
<h1 id="Install-Milvus-Python-SDK" class="common-anchor-header">Instalar el SDK de Python para Milvus<button data-href="#Install-Milvus-Python-SDK" class="anchor-icon" translate="no">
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
    </button></h1><p>En esta página se describe cómo instalar PyMilvus, el SDK de Python para Milvus, y cómo seleccionar las dependencias opcionales para bases de datos locales o modelos integrados.</p>
<h2 id="Requirements" class="common-anchor-header">Requisitos<button data-href="#Requirements" class="anchor-icon" translate="no">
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
    </button></h2><ul>
<li>PyMilvus 3.0.5 requiere Python 3.9 o posterior para conectarse a un servidor Milvus remoto.</li>
<li>Los ejemplos locales de Milvus Lite 3.2.2 requieren Python 3.10 o posterior y una plataforma compatible. Consulta <a href="/docs/es/milvus_lite.md">«Ejecutar Milvus Lite localmente</a>».</li>
<li>Instala las dependencias a través de <code translate="no">pip</code>. PyMilvus 3.0.5 requiere <code translate="no">protobuf&gt;=5.27.2</code>; no fijes por separado <code translate="no">protobuf==3.20.0</code>. No necesitas <code translate="no">grpcio-tools</code> para utilizar el SDK.</li>
</ul>
<h2 id="Install-PyMilvus-via-pip" class="common-anchor-header">Instala PyMilvus mediante pip<button data-href="#Install-PyMilvus-via-pip" class="anchor-icon" translate="no">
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
    </button></h2><p>PyMilvus está disponible en <a href="https://pypi.org/project/pymilvus/">el Python Package Index</a>.</p>
<div class="alert note">
Se recomienda instalar una versión de PyMilvus que coincida con la versión del servidor Milvus que hayas instalado. Para obtener más información, consulta <a href="/docs/es/release_notes.md">las Notas de la versión</a>.
</div>
<pre><code translate="no" class="language-bash">python3 -m pip install <span class="hljs-string">&quot;pymilvus==3.0.5&quot;</span>
<button class="copy-code-btn"></button></code></pre>
<p>Esto instala el cliente para un servidor Milvus remoto. No instala Milvus Lite ni ningún modelo integrado.</p>
<p>Para la base de datos local utilizada en <a href="/docs/es/quickstart.md">la guía de inicio rápido</a>, instala el complemento « <code translate="no">milvus-lite</code> » y el paquete Lite correspondiente:</p>
<pre><code translate="no" class="language-bash">python3 -m pip install <span class="hljs-string">&quot;pymilvus[milvus-lite]==3.0.5&quot;</span> <span class="hljs-string">&quot;milvus-lite==3.2.2&quot;</span>
<button class="copy-code-btn"></button></code></pre>
<p>Para los ayudantes de incrustación, instala el complemento independiente « <code translate="no">model</code> »:</p>
<pre><code translate="no" class="language-bash">python3 -m pip install <span class="hljs-string">&quot;pymilvus[model]==3.0.5&quot;</span>
<button class="copy-code-btn"></button></code></pre>
<p>En Windows, pip omite el complemento « <code translate="no">milvus-lite</code> » de PyMilvus 3.0.5 debido a su marcador de plataforma. El comando anterior especifica explícitamente « <code translate="no">milvus-lite</code> », por lo que se instala en Windows siempre que existan los archivos «wheels» para <code translate="no">faiss-cpu</code> y <code translate="no">pyarrow</code> compatibles con tu versión de Python.</p>
<h2 id="Verify-installation" class="common-anchor-header">Comprobación de la instalación<button data-href="#Verify-installation" class="anchor-icon" translate="no">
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
    </button></h2><p>Si PyMilvus está correctamente instalado, no se producirá ninguna excepción al ejecutar el siguiente comando.</p>
<pre><code translate="no" class="language-bash">python3 -c <span class="hljs-string">&quot;from pymilvus import MilvusClient&quot;</span>
<button class="copy-code-btn"></button></code></pre>
<p>Esto comprueba la importación del SDK, no la conexión al servidor. Sigue <a href="/docs/es/quickstart.md">la guía de inicio rápido</a> para crear una colección local, introducir datos y realizar una búsqueda.</p>
<h2 id="Whats-next" class="common-anchor-header">Próximos pasos<button data-href="#Whats-next" class="anchor-icon" translate="no">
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
    </button></h2><p>Una vez instalado PyMilvus, puedes:</p>
<ul>
<li><p>Aprender las operaciones básicas de Milvus:</p>
<ul>
<li><a href="/docs/es/manage-collections.md">Gestionar colecciones</a></li>
<li><a href="/docs/es/manage-partitions.md">Gestionar particiones</a></li>
<li><a href="/docs/es/insert-update-delete.md">Insertar, actualizar o insertar (upsert) y eliminar</a></li>
<li><a href="/docs/es/single-vector-search.md">Realizar búsquedas de un solo vector</a></li>
<li><a href="/docs/es/multi-vector-search.md">Búsqueda híbrida</a></li>
</ul></li>
<li><p>Explora <a href="/api-reference/pymilvus/v3.0.x/About.md">la referencia de la API de PyMilvus</a></p></li>
</ul>
