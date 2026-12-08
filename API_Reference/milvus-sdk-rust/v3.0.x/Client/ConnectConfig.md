# ConnectConfig

Connection settings used to create a [ClientV2](MilvusClientV2.md).

```rust
use milvus::v2::ConnectConfig;

let config = ConnectConfig::new()
    .uri("http://localhost:19530")
    .token("root:Milvus")
    .database("books");
```

gRPC message-size limits are fixed at 2 GB (`i32::MAX`) per message and are not configurable, matching the Java and C++ SDKs. The receive path therefore buffers and decompresses up to 2 GB for a single response, so large replies from the server can raise client memory use; bound or filter result sizes on the server when memory is a concern.

## Construction

- `ConnectConfig::new() -> ConnectConfig`

    Creates a value initialized with the SDK defaults.

**PARAMETERS:**

<!-- doc:block:start id="rust-connectconfig-parameters" -->

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `uri` | `String` | `"http://localhost:19530"` | URI of the Milvus server, for example `http://localhost:19530`. |
| `token` | `Option<String>` | `None` | Access token in the form `username:password`, base64-encoded before being sent as gRPC `authorization` metadata. An explicitly set token takes precedence over `username` and `password`. |
| `username` | `Option<String>` | `None` | Username used with `password` to form the authentication credential. |
| `password` | `Option<String>` | `None` | Password used with `username` to form the authentication credential. |
| `tls_server_name` | `Option<String>` | `None` | Overrides the DNS name used to verify the Milvus server's TLS certificate. |
| `secure` | `bool` | `false` | Whether to upgrade the connection to TLS even when the URI scheme is `http://` or omitted. |
| `ca_certificate` | `Option<String>` | `None` | Path to a PEM-encoded custom CA certificate file. |
| `client_certificate` | `Option<String>` | `None` | Path to the PEM-encoded client certificate file used for mutual TLS. |
| `client_key` | `Option<String>` | `None` | Path to the PEM-encoded client private-key file used for mutual TLS. |
| `connect_timeout` | `Duration` | `10s` | Maximum time `ClientV2::new` waits for Milvus to become ready. |
| `rpc_timeout` | `Duration` | `Duration::ZERO` | Timeout applied to each RPC attempt; `ZERO` disables the timeout. |
| `keepalive_time` | `Duration` | `10s` | Time between HTTP/2 keep-alive probes sent to the server. |
| `keepalive_timeout` | `Duration` | `5s` | Timeout for the server to respond to a keep-alive probe. |
| `keepalive_while_idle` | `bool` | `true` | Whether to send keep-alive probes while the connection is idle. |
| `zstd_compression` | `bool` | `false` | Whether to enable zstd compression for outgoing and incoming gRPC messages. |
| `database` | `String` | `""` | Database selected on connection; the `default` database is used when empty. |
| `retry` | `RetryConfig` | `RetryConfig::new()` | Retry policy applied to V2 RPC calls. See [RetryConfig](RetryConfig.md). |
| `telemetry` | `TelemetryConfig` | `TelemetryConfig::new()` | Client-side telemetry settings. See [TelemetryConfig](TelemetryConfig.md). |

<!-- doc:block:end id="rust-connectconfig-parameters" -->

**METHODS:**

Each field has a consuming setter, a mutable setter, and a getter.

- `uri(mut self, uri: impl Into<String>) -> Self`

    Sets the server URI. `set_uri(&mut self, uri)` and `get_uri() -> &str` are also available.

- `token(mut self, token: impl Into<String>) -> Self`

    Sets the access token. `set_token(&mut self, token)` and `get_token() -> &Option<String>` are also available.

- `username(mut self, username: impl Into<String>) -> Self`

    Sets the authentication username. `set_username(&mut self, username)` and `get_username() -> &Option<String>` are also available.

- `password(mut self, password: impl Into<String>) -> Self`

    Sets the authentication password. `set_password(&mut self, password)` and `get_password() -> &Option<String>` are also available.

- `tls_server_name(mut self, value: impl Into<String>) -> Self`

    Overrides the TLS certificate verification name. `set_tls_server_name(&mut self, value)` and `get_tls_server_name() -> &Option<String>` are also available.

- `secure(mut self, secure: bool) -> Self`

    Enables TLS even when the URI scheme is `http://` or omitted. `set_secure(&mut self, secure)` and `is_secure() -> bool` are also available.

- `ca_certificate(mut self, value: impl Into<String>) -> Self`

    Sets the custom CA certificate file path. `set_ca_certificate(&mut self, value)` and `get_ca_certificate() -> &Option<String>` are also available.

- `client_certificate(mut self, value: impl Into<String>) -> Self`

    Sets the client certificate file path for mutual TLS. `set_client_certificate(&mut self, value)` and `get_client_certificate() -> &Option<String>` are also available.

- `client_key(mut self, value: impl Into<String>) -> Self`

    Sets the client private-key file path for mutual TLS. `set_client_key(&mut self, value)` and `get_client_key() -> &Option<String>` are also available.

- `connect_timeout(mut self, timeout: Duration) -> Self`

    Sets the maximum connect wait. `set_connect_timeout(&mut self, timeout)` and `get_connect_timeout() -> Duration` are also available.

- `rpc_timeout(mut self, timeout: Duration) -> Self`

    Sets the per-RPC timeout. `set_rpc_timeout(&mut self, timeout)` and `get_rpc_timeout() -> Duration` are also available.

- `keepalive_time(mut self, value: Duration) -> Self`

    Sets the keep-alive probe interval. `set_keepalive_time(&mut self, value)` and `get_keepalive_time() -> Duration` are also available.

- `keepalive_timeout(mut self, value: Duration) -> Self`

    Sets the keep-alive probe timeout. `set_keepalive_timeout(&mut self, value)` and `get_keepalive_timeout() -> Duration` are also available.

- `keepalive_while_idle(mut self, value: bool) -> Self`

    Sets whether keep-alive probes are sent while idle. `set_keepalive_while_idle(&mut self, value)` and `get_keepalive_while_idle() -> bool` are also available.

- `zstd_compression(mut self, enabled: bool) -> Self`

    Enables or disables zstd compression for outgoing and incoming gRPC messages, which is disabled by default. `set_zstd_compression(&mut self, enabled)` and `get_zstd_compression() -> bool` are also available. The setting is preserved when the client rebuilds its channel, including on global-cluster failover.

- `database(mut self, database: impl Into<String>) -> Self`

    Sets the database selected on connection. `set_database(&mut self, database)` and `get_database() -> &str` are also available.

- `retry(mut self, retry: RetryConfig) -> Self`

    Sets the retry policy. `set_retry(&mut self, retry)` and `get_retry() -> &RetryConfig` are also available.

- `telemetry(mut self, telemetry: TelemetryConfig) -> Self`

    Sets the telemetry configuration. `set_telemetry(&mut self, telemetry)` and `get_telemetry() -> &TelemetryConfig` are also available.

- `username_password(self, username: &str, password: &str) -> Self`

    Sets both credentials and derives the token unless `token()` was called explicitly.

## Example

```rust
use milvus::v2::prelude::*;

let config = ConnectConfig::new()
    .uri("http://localhost:19530")
    .token("root:Milvus")
    .database("books");
let client = ClientV2::new(&config).await?;
```
