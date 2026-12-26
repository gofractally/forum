// PsiDE API annotations. Names and fields are checked against the compiled ABI.

/// Route Forum HTTP requests. GET /pql-schema publishes the query schema and POST /pql accepts compiled PQL. Other paths are resolved against the site folder in Files.
/// @action serveSys
/// @param request HTTP request forwarded by the platform.
/// @param socket Optional socket identifier supplied by the host. Forum replies synchronously.
/// @param user Optional authenticated account. Private reads require Forum's own host and no X-Psibase-Via header.
/// @auth Only the platform HTTP service may invoke this action directly.
/// @return An HTTP reply when a query or site resource matches, otherwise no reply.
fn serveSys() {}

/// Psibase account identifier. Use the account name in action JSON. PQL clients need the AccountNumber scalar handler for names.
/// @type AccountNumber
struct AccountNumber;

/// Incoming request. Only a direct request for the Forum host can use a private session.
/// @type HttpRequest
/// @field host Original host, used to check the network root.
/// @field method HTTP method, such as GET or POST.
/// @field target Requested path and optional query string.
/// @field contentType Media type of the incoming body.
/// @field headers HTTP headers. A forwarded request with X-Psibase-Via is treated as public.
/// @field body Request bytes. PQL expects binary compiled queries.
struct HttpRequest;

/// One header in a request or reply.
/// @type HttpHeader
/// @field name HTTP field name, compared case-insensitively.
/// @field value Header value.
struct HttpHeader;

/// Response served by Forum's query service or site.
/// @type HttpReply
/// @field status HTTP status code.
/// @field contentType Response media type.
/// @field body Encoded response bytes. Read PQL responses with the matching PSIO schema.
/// @field headers Other response headers.
struct HttpReply;
