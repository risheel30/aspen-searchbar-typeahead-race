const { TextEncoder, TextDecoder } = require('util');
if (typeof globalThis.TextEncoder === 'undefined') globalThis.TextEncoder = TextEncoder;
if (typeof globalThis.TextDecoder === 'undefined') globalThis.TextDecoder = TextDecoder;

const { Blob, File } = require('buffer');
if (typeof globalThis.Blob === 'undefined') globalThis.Blob = Blob;
if (typeof globalThis.File === 'undefined') globalThis.File = File;

const { ReadableStream, TransformStream, WritableStream } = require('stream/web');
if (typeof globalThis.ReadableStream === 'undefined') globalThis.ReadableStream = ReadableStream;
if (typeof globalThis.TransformStream === 'undefined') globalThis.TransformStream = TransformStream;
if (typeof globalThis.WritableStream === 'undefined') globalThis.WritableStream = WritableStream;

const { performance } = require('perf_hooks');
if (typeof globalThis.performance === 'undefined') globalThis.performance = performance;

require('whatwg-fetch');

const undici = require('undici');
if (typeof globalThis.Request === 'undefined') globalThis.Request = undici.Request;
if (typeof globalThis.Response === 'undefined') globalThis.Response = undici.Response;
if (typeof globalThis.fetch === 'undefined') globalThis.fetch = undici.fetch;
if (typeof globalThis.Headers === 'undefined') globalThis.Headers = undici.Headers;
if (typeof globalThis.FormData === 'undefined') globalThis.FormData = undici.FormData;

require('@testing-library/jest-dom');
