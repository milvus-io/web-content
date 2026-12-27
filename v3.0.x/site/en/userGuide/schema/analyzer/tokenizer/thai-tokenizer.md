---
id: thai-tokenizer.md
title: "Thai"
summary: "The thai tokenizer segments Thai text into word tokens and filters out whitespace and punctuation-only segments."
beta: Milvus 3.0.0+
---

# Thai

The `thai` tokenizer segments Thai text into word tokens without relying on spaces. Use this tokenizer when you need to build a custom analyzer pipeline for Thai or mixed Thai/English text.

## Configuration

<div class="alert note">

For Thai text, use the built-in [`thai`](thai-analyzer.md) analyzer in most cases. The built-in analyzer includes this tokenizer together with lowercasing, decimal digit normalization, and Thai stop-word removal. Use the `thai` tokenizer directly only when you need to build a custom analyzer pipeline.

</div>

To configure an analyzer using the `thai` tokenizer, set `tokenizer` to `thai` in `analyzer_params`.

<div class="multipleCode">
    <a href="#python">Python</a>
    <a href="#java">Java</a>
    <a href="#go">Go</a>
    <a href="#rust">Rust</a>
    <a href="#cpp">C++</a>
    <a href="#javascript">NodeJS</a>
    <a href="#csharp">C#</a>
    <a href="#bash">cURL</a>
</div>

```python
analyzer_params = {
    "tokenizer": "thai",
}
```

```java
Map<String, Object> analyzerParams = new HashMap<>();
analyzerParams.put("tokenizer", "thai");
```

```go
analyzerParams := map[string]any{"tokenizer": "thai"}
```

```rust
let analyzer_params = serde_json::json!({
    "tokenizer": "thai"
});
```

```cpp
nlohmann::json analyzer_params = {
    {"tokenizer", "thai"},
};
```

```javascript
const analyzer_params = {
    "tokenizer": "thai",
};
```

```csharp
Dictionary<string, object> analyzerParams = new()
{
    ["tokenizer"] = "thai"
};
```

```bash
# restful
analyzerParams='{
  "tokenizer": "thai"
}'
```

Starting with Milvus 3.0.8, the `thai` tokenizer accepts an optional `position_mode` parameter through the object form of `tokenizer`. Possible values:

- `"char"` (default): Token positions count Unicode characters, including the whitespace and punctuation segments that the tokenizer skips out of its output. Phrase and proximity matching therefore behaves as if skipped characters occupy their positions in the text.
- `"token"`: Token positions count emitted word tokens only. Skipped whitespace and punctuation segments neither produce tokens nor occupy positions.

Any other value fails schema validation.

<div class="multipleCode">
    <a href="#python">Python</a>
    <a href="#java">Java</a>
    <a href="#go">Go</a>
    <a href="#rust">Rust</a>
    <a href="#cpp">C++</a>
    <a href="#javascript">NodeJS</a>
    <a href="#csharp">C#</a>
    <a href="#bash">cURL</a>
</div>

```python
analyzer_params = {
    "tokenizer": {
        "type": "thai",
        "position_mode": "token",
    }
}
```

```java
Map<String, Object> analyzerParams = new HashMap<>();
analyzerParams.put("tokenizer", new HashMap<String, Object>() {{
    put("type", "thai");
    put("position_mode", "token");
}});
```

```go
analyzerParams := map[string]any{
    "tokenizer": map[string]any{
        "type":          "thai",
        "position_mode": "token",
    },
}
```

```rust
let analyzer_params = serde_json::json!({
    "tokenizer": {
        "type": "thai",
        "position_mode": "token"
    }
});
```

```cpp
nlohmann::json analyzer_params = {
    {"tokenizer", {
        {"type", "thai"},
        {"position_mode", "token"},
    }}
};
```

```javascript
const analyzer_params = {
    "tokenizer": {
        "type": "thai",
        "position_mode": "token",
    },
};
```

```csharp
Dictionary<string, object> analyzerParams = new()
{
    ["tokenizer"] = new Dictionary<string, object>
    {
        ["type"] = "thai",
        ["position_mode"] = "token"
    }
};
```

```bash
# restful
analyzerParams='{
  "tokenizer": {
    "type": "thai",
    "position_mode": "token"
  }
}'
```

The tokenizer can work with one or more filters. For example, the following configuration uses the `thai` tokenizer with the [`lowercase`](lowercase-filter.md) and [`decimaldigit`](decimaldigit-filter.md) filters:

<div class="multipleCode">
    <a href="#python">Python</a>
    <a href="#java">Java</a>
    <a href="#go">Go</a>
    <a href="#rust">Rust</a>
    <a href="#cpp">C++</a>
    <a href="#javascript">NodeJS</a>
    <a href="#csharp">C#</a>
    <a href="#bash">cURL</a>
</div>

```python
analyzer_params = {
    "tokenizer": "thai",
    "filter": [
        "lowercase",
        "decimaldigit",
    ],
}
```

```java
Map<String, Object> analyzerParams = new HashMap<>();
analyzerParams.put("tokenizer", "thai");
analyzerParams.put("filter", Arrays.asList("lowercase", "decimaldigit"));
```

```go
analyzerParams = map[string]any{"tokenizer": "thai", "filter": []any{"lowercase", "decimaldigit"}}
```

```rust
let analyzer_params = serde_json::json!({
    "tokenizer": "thai",
    "filter": ["lowercase", "decimaldigit"]
});
```

```cpp
nlohmann::json analyzer_params = {
    {"tokenizer", "thai"},
    {"filter", {"lowercase", "decimaldigit"}},
};
```

```javascript
const analyzer_params = {
    "tokenizer": "thai",
    "filter": ["lowercase", "decimaldigit"],
};
```

```csharp
Dictionary<string, object> analyzerParams = new()
{
    ["tokenizer"] = "thai",
    ["filter"] = new List<object> { "lowercase", "decimaldigit" }
};
```

```bash
# restful
analyzerParams='{
  "tokenizer": "thai",
  "filter": [
    "lowercase",
    "decimaldigit"
  ]
}'
```

This custom pipeline is not equivalent to the built-in `thai` analyzer because it does not include the built-in `_thai_` stop-word dictionary. For the complete predefined pipeline, use `{"type": "thai"}`.

The tokenizer applies the following behavior:

- **Thai segmentation**: Segments Thai text into word tokens without relying on whitespace.
- **Whitespace and punctuation filtering**: Filters out whitespace and punctuation-only segments. This differs from the [`icu`](icu-tokenizer.md) tokenizer, which can preserve punctuation and spaces as tokens.
- **Mixed-script text**: Emits Latin word tokens in mixed Thai/English text.
- **Tokenizer only**: Does not lowercase tokens, normalize Unicode digits, or remove stop words. Add filters or use the built-in [`thai`](thai-analyzer.md) analyzer for those steps.
- **Position semantics**: Uses character-based token positions that include skipped whitespace and punctuation by default, which keeps phrase and proximity matching behavior consistent with other non-Latin tokenizers. Set `position_mode` to `"token"` to count word tokens instead; see [Configuration](#Configuration).

After defining `analyzer_params`, you can apply the analyzer to a `VARCHAR` field when defining a collection schema. For details, refer to [Example use](analyzer-overview.md#Example-use).

## Examples

Before applying the analyzer configuration to your collection schema, verify its behavior using the `run_analyzer` method.

### Analyzer configuration

<div class="multipleCode">
    <a href="#python">Python</a>
    <a href="#java">Java</a>
    <a href="#go">Go</a>
    <a href="#rust">Rust</a>
    <a href="#cpp">C++</a>
    <a href="#javascript">NodeJS</a>
    <a href="#csharp">C#</a>
    <a href="#bash">cURL</a>
</div>

```python
analyzer_params = {
    "tokenizer": "thai",
}
```

```java
Map<String, Object> analyzerParams = new HashMap<>();
analyzerParams.put("tokenizer", "thai");
```

```go
analyzerParams = map[string]any{"tokenizer": "thai"}
```

```rust
let analyzer_params = serde_json::json!({
    "tokenizer": "thai"
});
```

```cpp
nlohmann::json analyzer_params = {
    {"tokenizer", "thai"},
};
```

```javascript
const analyzer_params = {
    "tokenizer": "thai",
};
```

```csharp
Dictionary<string, object> analyzerParams = new()
{
    ["tokenizer"] = "thai"
};
```

```bash
# restful
analyzerParams='{
  "tokenizer": "thai"
}'
```

### Verification using `run_analyzer`

<div class="multipleCode">
    <a href="#python">Python</a>
    <a href="#java">Java</a>
    <a href="#go">Go</a>
    <a href="#rust">Rust</a>
    <a href="#cpp">C++</a>
    <a href="#javascript">NodeJS</a>
    <a href="#csharp">C#</a>
    <a href="#bash">cURL</a>
</div>

```python
from pymilvus import MilvusClient

client = MilvusClient(uri="http://localhost:19530")

sample_text = "สวัสดี! ทดสอบ, ระบบ Milvus ๑๒๓"

result = client.run_analyzer(sample_text, analyzer_params)
print(result)
```

```java
import io.milvus.v2.client.ConnectConfig;
import io.milvus.v2.client.MilvusClientV2;
import io.milvus.v2.service.vector.request.RunAnalyzerReq;
import io.milvus.v2.service.vector.response.RunAnalyzerResp;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

ConnectConfig config = ConnectConfig.builder()
        .uri("http://localhost:19530")
        .token("root:Milvus")
        .build();
MilvusClientV2 client = new MilvusClientV2(config);

List<String> texts = new ArrayList<>();
texts.add("สวัสดี! ทดสอบ, ระบบ Milvus ๑๒๓");

RunAnalyzerResp resp = client.runAnalyzer(RunAnalyzerReq.builder()
        .texts(texts)
        .analyzerParams(analyzerParams)
        .build());
List<RunAnalyzerResp.AnalyzerResult> results = resp.getResults();
```

```go
import (
    "context"
    "encoding/json"
    "fmt"

    "github.com/milvus-io/milvus/client/v3/milvusclient"
)

ctx := context.Background()

client, err := milvusclient.New(ctx, &milvusclient.ClientConfig{
    Address: "http://localhost:19530",
    APIKey:  "root:Milvus",
})
if err != nil {
    fmt.Println(err.Error())
    // handle error
}

bs, _ := json.Marshal(analyzerParams)
texts := []string{"สวัสดี! ทดสอบ, ระบบ Milvus ๑๒๓"}
option := milvusclient.NewRunAnalyzerOption(texts...).
    WithAnalyzerParamsStr(string(bs))

result, err := client.RunAnalyzer(ctx, option)
if err != nil {
    fmt.Println(err.Error())
    // handle error
}
```

```rust
use milvus::v2::error::Result;
use milvus::v2::prelude::*;

let config = ConnectConfig::new().uri("http://localhost:19530").token("root:Milvus");
let client = ClientV2::new(&config).await?;

let texts = ["สวัสดี! ทดสอบ, ระบบ Milvus ๑๒๓".to_string()];
let analyzer_params = serde_json::json!({
    "tokenizer": "thai"
});

let result = client.run_analyzer(
    RunAnalyzerRequest::builder()
        .texts(texts)
        .analyzer_params(analyzer_params)
        .build()?,
).await?;

println!("{:?}", result.results());
```

```cpp
#include "milvus/MilvusClientV2.h"
#include <iostream>
#include <string>

auto client = milvus::MilvusClientV2::Create();

milvus::ConnectParam connect_param{"http://localhost:19530", "root:Milvus"};
auto status = client->Connect(connect_param);
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}

std::string text = "สวัสดี! ทดสอบ, ระบบ Milvus ๑๒๓";
auto request = milvus::RunAnalyzerRequest()
                       .AddText(text)
                       .WithAnalyzerParams(analyzer_params);

milvus::RunAnalyzerResponse response;
status = client->RunAnalyzer(request, response);
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}
```

```javascript
const res = await client.runAnalyzer({
    text: 'สวัสดี! ทดสอบ, ระบบ Milvus ๑๒๓',
    analyzer_params: analyzer_params
});

console.log(res);
```

```csharp
using Milvus.Client.V2;
using Milvus.Client.V2.Requests.Utility;
using Milvus.Client.V2.Responses.Utility;
using Milvus.Client.V2.Types;
using System.Collections.Generic;

MilvusClientV2 client = new(new ConnectConfig
{
    Uri = "http://localhost:19530",
    Username = "root",
    Password = "Milvus"
});

string sampleText = "สวัสดี! ทดสอบ, ระบบ Milvus ๑๒๓";

RunAnalyzerResp result = await client.RunAnalyzerAsync(new RunAnalyzerReq
{
    AnalyzerParams = analyzerParams,
    Texts = [sampleText]
});

foreach (AnalyzerToken t in result.Results.SelectMany(r => r.Tokens))
{
    Console.WriteLine(t.Token);
}
```

```bash
export CLUSTER_ENDPOINT="http://localhost:19530"

export TOKEN="root:Milvus"

# restful
curl --request POST \
  --url "${CLUSTER_ENDPOINT}/v2/vectordb/common/run_analyzer" \
  --header "Authorization: Bearer ${TOKEN}" \
  --header "Content-Type: application/json" \
  --data '{
    "text": ["สวัสดี! ทดสอบ, ระบบ Milvus ๑๒๓"],
    "analyzerParams": "{\"tokenizer\":\"thai\"}"
  }'
```

### Expected output

```
['สวัสดี', 'ทดสอบ', 'ระบบ', 'Milvus', '๑๒๓']
```
