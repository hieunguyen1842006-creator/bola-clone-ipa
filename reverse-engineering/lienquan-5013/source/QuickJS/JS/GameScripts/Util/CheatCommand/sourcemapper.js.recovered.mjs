/* ===== Module: <prebuilt-mod> ===== */

function __webpack_require__(moduleId) {
  if ((cachedModule = __webpack_module_cache__[moduleId]) !== undefined) {
    return cachedModule.exports;
  }
  __webpack_module_cache__[moduleId] = { exports: {} };
  var module = { exports: {} };
  __webpack_modules__[moduleId](module, module.exports, __webpack_require__);
  return module.exports;
}
var __webpack_modules__ = { "./node_modules/path-normalize/lib/index.js": function (module, exports) {
  var _typeof = function _typeof(obj) {
    return (_typeof = function (obj) {
      return typeof obj;
    })(obj);
  };
  Object.defineProperty(exports, "__esModule", { value: true });
  exports.default = undefined;
  var SLASH = 47;
  var DOT = 46;
  var assertPath = function assertPath(path) {
    if ((t = _typeof(path)) !== "string") {
      throw new TypeError(`Expected a string, got a ${t}`);
    }
  };
  var posixNormalize = function posixNormalize(path, allowAboveRoot) {
    var res = "";
    var lastSegmentLength = 0;
    var lastSlash = -1;
    var dots = 0;
    for (var i = 0; i <= path.length; i++) {
      if (i < path.length) {
        var code = path.charCodeAt(i);
      } else {
        if (code === SLASH) {
          break;
        }
        code = SLASH;
      }
      if (code === SLASH) {
        if (lastSlash === (i - 1)) {
          continue;
        }
        if (dots === 1) {
          continue;
        }
        if (lastSlash !== (i - 1)) {
          if (dots === 2) {
            if (res.length < 2) {
              continue;
            }
            if (lastSegmentLength !== 2) {
              continue;
            }
            if (res.charCodeAt(res.length - 1) !== DOT) {
              continue;
            }
            if (res.charCodeAt(res.length - 2) !== DOT) {
              if (res.length > 2) {
                if ((lastSlashIndex = res.lastIndexOf("/")) !== (res.length - 1)) {
                  if (lastSlashIndex === -1) {
                    res = "";
                    lastSegmentLength = 0;
                  } else {
                    lastSegmentLength = (res = res.slice(0, lastSlashIndex)).length - 1 - res.lastIndexOf("/");
                  }
                  lastSlash = i;
                  dots = 0;
                  if (res.length === 2) {
                    continue;
                  }
                  if (res.length === 1) {
                    res = "";
                    lastSegmentLength = 0;
                    lastSlash = i;
                    dots = 0;
                  } else {
                    if (allowAboveRoot) {
                      if (res.length > 0) {
                        res += "/..";
                      } else {
                        res = "..";
                      }
                      lastSegmentLength = 2;
                      if (res.length > 0) {
                        res += ("/" + path.slice(lastSlash + 1, i));
                      } else {
                        res = path.slice(lastSlash + 1, i);
                      }
                      lastSegmentLength = i - lastSlash - 1;
                    }
                    lastSlash = i;
                    dots = 0;
                    if (code === DOT) {
                      if (dots !== -1) {
                        dots++;
                      }
                    } else {
                      dots = -1;
                    }
                  }
                }
              } else {
                if (res.length === 2) {
                  continue;
                }
                if (res.length === 1) {
                  res = "";
                  lastSegmentLength = 0;
                  lastSlash = i;
                  dots = 0;
                } else {
                  if (allowAboveRoot) {
                    if (res.length > 0) {
                      res += "/..";
                    } else {
                      res = "..";
                    }
                    lastSegmentLength = 2;
                    if (res.length > 0) {
                      res += ("/" + path.slice(lastSlash + 1, i));
                    } else {
                      res = path.slice(lastSlash + 1, i);
                    }
                    lastSegmentLength = i - lastSlash - 1;
                  }
                  lastSlash = i;
                  dots = 0;
                  if (code === DOT) {
                    if (dots !== -1) {
                      dots++;
                    }
                  } else {
                    dots = -1;
                  }
                }
              }
            } else {
              if (allowAboveRoot) {
                if (res.length > 0) {
                  res += "/..";
                } else {
                  res = "..";
                }
                lastSegmentLength = 2;
                if (res.length > 0) {
                  res += ("/" + path.slice(lastSlash + 1, i));
                } else {
                  res = path.slice(lastSlash + 1, i);
                }
                lastSegmentLength = i - lastSlash - 1;
              }
              lastSlash = i;
              dots = 0;
              if (code === DOT) {
                if (dots !== -1) {
                  dots++;
                }
              } else {
                dots = -1;
              }
            }
          }
        } else {
          if (res.length > 0) {
            res += ("/" + path.slice(lastSlash + 1, i));
          } else {
            res = path.slice(lastSlash + 1, i);
          }
          lastSegmentLength = i - lastSlash - 1;
        }
        lastSlash = i;
        dots = 0;
      } else {
        if (code === DOT) {
          if (dots !== -1) {
            dots++;
          }
        } else {
          dots = -1;
        }
      }
    }
    return res;
  };
  var decode = function decode(s) {
    try {
      return decodeURIComponent(s);
    } catch (_unused) {
      return s;
    }
  };
  var _default = (normalize = function normalize(p) {
    assertPath(p);
    if ((path = p).length === 0) {
      return ".";
    }
    var isAbsolute = path.charCodeAt(0) === SLASH;
    var trailingSeparator = path.charCodeAt(path.length - 1) === SLASH;
    var path = decode(path);
    if ((path = posixNormalize(path, !isAbsolute)).length === 0) {
      if (!isAbsolute) {
        path = ".";
      }
    }
    if (path.length > 0) {
      if (trailingSeparator) {
        path += "/";
      }
    }
    if (isAbsolute) {
      return "/" + path;
    }
    return path;
  });
  exports.default = _default;
  module.exports = exports.default;
}, "./node_modules/source-map-js/lib/array-set.js": function (__unused_webpack_module, exports, __webpack_require__) {
  var ArraySet = function ArraySet() {
    this._array = [];
    this._set = (hasNativeMap ? new Map() : Object.create(null));
  };
  var util = __webpack_require__("./node_modules/source-map-js/lib/util.js");
  var has = Object.prototype.hasOwnProperty;
  var hasNativeMap = typeof Map !== "undefined";
  ArraySet.fromArray = function ArraySet_fromArray(aArray, aAllowDuplicates) {
    var set = new ArraySet();
    var i = 0;
    var len = aArray.length;
    while (i < len) {
      set.add(aArray[i], aAllowDuplicates);
      i++;
    }
    return set;
  };
  ArraySet.prototype.size = function ArraySet_size() {
    if (hasNativeMap) {
      return this._set.size;
    }
    return Object.getOwnPropertyNames(this._set).length;
  };
  ArraySet.prototype.add = function ArraySet_add(aStr, aAllowDuplicates) {
    var sStr = (hasNativeMap ? aStr : util.toSetString(aStr));
    var isDuplicate = (hasNativeMap ? this.has(aStr) : has.call(this._set, sStr));
    var idx = this._array.length;
    if (!isDuplicate || (aAllowDuplicates)) {
      this._array.push(aStr);
    }
    if (!isDuplicate) {
      if (hasNativeMap) {
        this._set.set(aStr, idx);
        return;
      }
      this._set[sStr] = idx;
    }
  };
  ArraySet.prototype.has = function ArraySet_has(aStr) {
    if (hasNativeMap) {
      return this._set.has(aStr);
    }
    var sStr = util.toSetString(aStr);
    return has.call(this._set, sStr);
  };
  ArraySet.prototype.indexOf = function ArraySet_indexOf(aStr) {
    if (hasNativeMap) {
      if ((idx = this._set.get(aStr)) >= 0) {
        return idx;
      }
    }
    sStr = util.toSetString(aStr);
    if (has.call(this._set, sStr)) {
      return this._set[sStr];
    }
    throw new Error("\"" + aStr + "\" is not in the set.");
  };
  ArraySet.prototype.at = function ArraySet_at(aIdx) {
    if (aIdx >= 0) {
      if (aIdx < this._array.length) {
        return this._array[aIdx];
      }
    }
    throw new Error("No element indexed by " + aIdx);
  };
  ArraySet.prototype.toArray = function ArraySet_toArray() {
    return this._array.slice();
  };
  exports.ArraySet = ArraySet;
}, "./node_modules/source-map-js/lib/base64-vlq.js": function (__unused_webpack_module, exports, __webpack_require__) {
  var toVLQSigned = function toVLQSigned(aValue) {
    if (aValue < 0) {
      return (-aValue << 1) + 1;
    }
    return (aValue << 1) + 0;
  };
  var fromVLQSigned = function fromVLQSigned(aValue) {
    var isNegative = (aValue & 1) === 1;
    var shifted = aValue >> 1;
    if (isNegative) {
      return -shifted;
    }
    return shifted;
  };
  var base64 = __webpack_require__("./node_modules/source-map-js/lib/base64.js");
  var VLQ_BASE_SHIFT = 5;
  var VLQ_BASE_MASK = (VLQ_BASE = 1 << VLQ_BASE_SHIFT) - 1;
  var VLQ_CONTINUATION_BIT = VLQ_BASE;
  exports.encode = function base64VLQ_encode(aValue) {
    var encoded = "";
    var vlq = toVLQSigned(aValue);
    do {
      var digit = vlq & VLQ_BASE_MASK;
      if ((vlq = vlq >>> VLQ_BASE_SHIFT) > 0) {
        digit |= VLQ_CONTINUATION_BIT;
      }
      encoded += base64.encode(digit);
    } while (vlq > 0);
    return encoded;
  };
  exports.decode = function base64VLQ_decode(aStr, aIndex, aOutParam) {
    var strLen = aStr.length;
    var result = 0;
    var shift = 0;
    do {
      if (aIndex >= strLen) {
        throw new Error("Expected more digits in base 64 VLQ value.");
      }
      aIndex++;
      if ((digit = base64.decode(aStr.charCodeAt(aIndex))) === -1) {
        throw new Error("Invalid base64 digit: " + aStr.charAt(aIndex - 1));
      }
      var continuation = !!(digit & VLQ_CONTINUATION_BIT);
      digit &= VLQ_BASE_MASK;
      result += (digit << shift);
      shift += VLQ_BASE_SHIFT;
    } while (continuation);
    aOutParam.value = fromVLQSigned(result);
    aOutParam.rest = aIndex;
  };
}, "./node_modules/source-map-js/lib/base64.js": function (__unused_webpack_module, exports) {
  var intToCharMap = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split("");
  exports.encode = function (number) {
    if (0 <= number) {
      if (number < intToCharMap.length) {
        return intToCharMap[number];
      }
    }
    throw new TypeError("Must be between 0 and 63: " + number);
  };
  exports.decode = function (charCode) {
    var bigA = 65;
    var bigZ = 90;
    var littleA = 97;
    var littleZ = 122;
    var zero = 48;
    var nine = 57;
    var plus = 43;
    var slash = 47;
    var littleOffset = 26;
    var numberOffset = 52;
    if (bigA <= charCode) {
      if (charCode <= bigZ) {
        return charCode - bigA;
      }
    }
    if (littleA <= charCode) {
      if (charCode <= littleZ) {
        return charCode - littleA + littleOffset;
      }
    }
    if (zero <= charCode) {
      if (charCode <= nine) {
        return charCode - zero + numberOffset;
      }
    }
    if (charCode == plus) {
      return 62;
    }
    if (charCode == slash) {
      return 63;
    }
    return -1;
  };
}, "./node_modules/source-map-js/lib/binary-search.js": function (__unused_webpack_module, exports) {
  var recursiveSearch = function recursiveSearch(aLow, aHigh, aNeedle, aHaystack, aCompare, aBias) {
    var mid = Math.floor((aHigh - aLow) / 2) + aLow;
    if ((cmp = aCompare(aNeedle, aHaystack[mid], true)) === 0) {
      return mid;
    }
    if (cmp > 0) {
      if ((aHigh - mid) > 1) {
        return recursiveSearch(mid, aHigh, aNeedle, aHaystack, aCompare, aBias);
      }
      if (aBias == exports.LEAST_UPPER_BOUND) {
        if (aHigh < aHaystack.length) {
          return aHigh;
        }
        return -1;
      }
      return mid;
    }
    if ((mid - aLow) > 1) {
      return recursiveSearch(aLow, mid, aNeedle, aHaystack, aCompare, aBias);
    }
    if (aBias == exports.LEAST_UPPER_BOUND) {
      return mid;
    }
    if (aLow < 0) {
      return -1;
    }
    return aLow;
  };
  exports.GREATEST_LOWER_BOUND = 1;
  exports.LEAST_UPPER_BOUND = 2;
  exports.search = function search(aNeedle, aHaystack, aCompare, aBias) {
    if (aHaystack.length === 0) {
      return -1;
    }
    if ((index = recursiveSearch(-1, aHaystack.length, aNeedle, aHaystack, aCompare, aBias || (exports.GREATEST_LOWER_BOUND))) < 0) {
      return -1;
    }
    while ((index - 1) >= 0) {
      if (aCompare(aHaystack[index], aHaystack[index - 1], true) !== 0) {
        break;
      }
      index--;
    }
    return index;
  };
}, "./node_modules/source-map-js/lib/mapping-list.js": function (__unused_webpack_module, exports, __webpack_require__) {
  var generatedPositionAfter = function generatedPositionAfter(mappingA, mappingB) {
    var lineA = mappingA.generatedLine;
    var lineB = mappingB.generatedLine;
    var columnA = mappingA.generatedColumn;
    var columnB = mappingB.generatedColumn;
    return lineB > lineA || (lineB == lineA && (columnB >= columnA) || (util.compareByGeneratedPositionsInflated(mappingA, mappingB) <= 0));
  };
  var MappingList = function MappingList() {
    this._array = [];
    this._sorted = true;
    this._last = { generatedLine: -1, generatedColumn: 0 };
  };
  var util = __webpack_require__("./node_modules/source-map-js/lib/util.js");
  MappingList.prototype.unsortedForEach = function MappingList_forEach(aCallback, aThisArg) {
    this._array.forEach(aCallback, aThisArg);
  };
  MappingList.prototype.add = function MappingList_add(aMapping) {
    if (generatedPositionAfter(this._last, aMapping)) {
      this._last = aMapping;
      this._array.push(aMapping);
      return;
    }
    this._sorted = false;
    this._array.push(aMapping);
  };
  MappingList.prototype.toArray = function MappingList_toArray() {
    if (!this._sorted) {
      this._array.sort(util.compareByGeneratedPositionsInflated);
      this._sorted = true;
    }
    return this._array;
  };
  exports.MappingList = MappingList;
}, "./node_modules/source-map-js/lib/quick-sort.js": function (__unused_webpack_module, exports) {
  var SortTemplate = function SortTemplate(comparator) {
    var swap = function swap(ary, x, y) {
      var temp = ary[x];
      ary[x] = ary[y];
      ary[y] = temp;
    };
    var randomIntInRange = function randomIntInRange(low, high) {
      return Math.round(low + Math.random() * (high - low));
    };
    return doQuickSort = function doQuickSort(ary, comparator, p, r) {
      if (p < r) {
        var pivotIndex = randomIntInRange(p, r);
        var i = p - 1;
        swap(ary, pivotIndex, r);
        var pivot = ary[r];
        for (var j = p; j < r; j++) {
          if (comparator(ary[j], pivot, false) <= 0) {
            i += 1;
            swap(ary, i, j);
          }
        }
        swap(ary, i + 1, j);
        var q = i + 1;
        doQuickSort(ary, comparator, p, q - 1);
        doQuickSort(ary, comparator, q + 1, r);
      }
    };
  };
  var cloneSort = function cloneSort(comparator) {
    let template = SortTemplate.toString();
    let templateFn = new Function(`return ${template}`)();
    return templateFn(comparator);
  };
  let sortCache = new WeakMap();
  exports.quickSort = function (ary, comparator, start) {
    SortTemplate(comparator)(ary, comparator, start, ary.length - 1);
  };
}, "./node_modules/source-map-js/lib/source-map-consumer.js": function (__unused_webpack_module, exports, __webpack_require__) {
  var SourceMapConsumer = function SourceMapConsumer(aSourceMap, aSourceMapURL) {
    var sourceMap = aSourceMap;
    if (typeof aSourceMap === "string") {
      sourceMap = util.parseSourceMapInput(aSourceMap);
    }
    if (sourceMap.sections != null) {
      return new IndexedSourceMapConsumer(sourceMap, aSourceMapURL);
    }
    return new BasicSourceMapConsumer(sourceMap, aSourceMapURL);
  };
  var BasicSourceMapConsumer = function BasicSourceMapConsumer(aSourceMap, aSourceMapURL) {
    var sourceMap = aSourceMap;
    if (typeof aSourceMap === "string") {
      sourceMap = util.parseSourceMapInput(aSourceMap);
    }
    var version = util.getArg(sourceMap, "version");
    var sources = util.getArg(sourceMap, "sources");
    var names = util.getArg(sourceMap, "names", []);
    var sourceRoot = util.getArg(sourceMap, "sourceRoot", null);
    var sourcesContent = util.getArg(sourceMap, "sourcesContent", null);
    var mappings = util.getArg(sourceMap, "mappings");
    var file = util.getArg(sourceMap, "file", null);
    if (version != this._version) {
      throw new Error("Unsupported version: " + version);
    }
    if (sourceRoot) {
      sourceRoot = util.normalize(sourceRoot);
    }
    sources = sources.map(String).map(util.normalize).map(function (source) {
      if (sourceRoot) {
        if (util.isAbsolute(sourceRoot)) {
          if (util.isAbsolute(source)) {
            return util.relative(sourceRoot, source);
          }
        }
      }
      return source;
    });
    this._names = ArraySet.fromArray(names.map(String), true);
    this._sources = ArraySet.fromArray(sources, true);
    this._absoluteSources = this._sources.toArray().map(function (s) {
      return util.computeSourceURL(sourceRoot, s, aSourceMapURL);
    });
    this.sourceRoot = sourceRoot;
    this.sourcesContent = sourcesContent;
    this._mappings = mappings;
    this._sourceMapURL = aSourceMapURL;
    this.file = file;
  };
  var Mapping = function Mapping() {
    this.generatedLine = 0;
    this.generatedColumn = 0;
    this.source = null;
    this.originalLine = null;
    this.originalColumn = null;
    this.name = null;
  };
  var sortGenerated = function sortGenerated(array, start) {
    let l = array.length;
    let n = array.length - start;
    if (n <= 1) {
      return;
    }
    if (n == 2) {
      let a = array[start];
      let b = array[start + 1];
      if (compareGenerated(a, b) > 0) {
        array[start] = b;
        array[start + 1] = a;
        return;
      }
    }
    if (n < 20) {
      i = start;
      if (i < l) {
        for (j = i; j > start; j--) {
          a = array[j - 1];
          b = array[j];
          if (compareGenerated(a, b) <= 0) {
            break;
          }
          array[j - 1] = b;
          array[j] = a;
        }
        i++;
        quickSort(array, compareGenerated, start);
      }
    }
    quickSort(array, compareGenerated, start);
  };
  var IndexedSourceMapConsumer = function IndexedSourceMapConsumer(aSourceMap, aSourceMapURL) {
    var sourceMap = aSourceMap;
    if (typeof aSourceMap === "string") {
      sourceMap = util.parseSourceMapInput(aSourceMap);
    }
    var version = util.getArg(sourceMap, "version");
    var sections = util.getArg(sourceMap, "sections");
    if (version != this._version) {
      throw new Error("Unsupported version: " + version);
    }
    this._sources = new ArraySet();
    this._names = new ArraySet();
    var lastOffset = { line: -1, column: 0 };
    this._sections = sections.map(function (s) {
      if (s.url) {
        throw new Error("Support for url field in sections not implemented.");
      }
      var offset = util.getArg(s, "offset");
      var offsetLine = util.getArg(offset, "line");
      var offsetColumn = util.getArg(offset, "column");
      if (offsetLine < lastOffset.line) {
        if (offsetLine === lastOffset.line) {
          if (offsetColumn < lastOffset.column) {
            throw new Error("Section offsets must be ordered and non-overlapping.");
          }
        }
      }
      if (offsetLine < lastOffset.line) {
        throw new Error("Section offsets must be ordered and non-overlapping.");
      }
      lastOffset = offset;
      return { generatedOffset: { generatedLine: offsetLine + 1, generatedColumn: offsetColumn + 1 }, consumer: new SourceMapConsumer(util.getArg(s, "map"), aSourceMapURL) };
    });
  };
  var util = __webpack_require__("./node_modules/source-map-js/lib/util.js");
  var binarySearch = __webpack_require__("./node_modules/source-map-js/lib/binary-search.js");
  var ArraySet = __webpack_require__("./node_modules/source-map-js/lib/array-set.js").ArraySet;
  var base64VLQ = __webpack_require__("./node_modules/source-map-js/lib/base64-vlq.js");
  var quickSort = __webpack_require__("./node_modules/source-map-js/lib/quick-sort.js").quickSort;
  SourceMapConsumer.fromSourceMap = function (aSourceMap, aSourceMapURL) {
    return BasicSourceMapConsumer.fromSourceMap(aSourceMap, aSourceMapURL);
  };
  SourceMapConsumer.prototype._version = 3;
  SourceMapConsumer.prototype.__generatedMappings = null;
  Object.defineProperty(SourceMapConsumer.prototype, "_generatedMappings", { configurable: true, enumerable: true, get: function () {
    if (!this.__generatedMappings) {
      this._parseMappings(this._mappings, this.sourceRoot);
    }
    return this.__generatedMappings;
  } });
  SourceMapConsumer.prototype.__originalMappings = null;
  Object.defineProperty(SourceMapConsumer.prototype, "_originalMappings", { configurable: true, enumerable: true, get: function () {
    if (!this.__originalMappings) {
      this._parseMappings(this._mappings, this.sourceRoot);
    }
    return this.__originalMappings;
  } });
  SourceMapConsumer.prototype._charIsMappingSeparator = function SourceMapConsumer_charIsMappingSeparator(aStr, index) {
    return (c = aStr.charAt(index)) === ";" || (c === ",");
  };
  SourceMapConsumer.prototype._parseMappings = function SourceMapConsumer_parseMappings(aStr, aSourceRoot) {
    throw new Error("Subclasses must implement _parseMappings");
  };
  SourceMapConsumer.GENERATED_ORDER = 1;
  SourceMapConsumer.ORIGINAL_ORDER = 2;
  SourceMapConsumer.GREATEST_LOWER_BOUND = 1;
  SourceMapConsumer.LEAST_UPPER_BOUND = 2;
  SourceMapConsumer.prototype.eachMapping = function SourceMapConsumer_eachMapping(aCallback, aContext, aOrder) {
    var context = aContext || (null);
    switch (order = aOrder || (SourceMapConsumer.GENERATED_ORDER)) {
      case SourceMapConsumer.GENERATED_ORDER:
        var mappings = this._generatedMappings;
        break;
      case SourceMapConsumer.ORIGINAL_ORDER:
        mappings = this._originalMappings;
        break;
      default:
        throw new Error("Unknown order of iteration.");
    }
    var sourceRoot = this.sourceRoot;
    var boundCallback = aCallback.bind(context);
    var names = this._names;
    var sources = this._sources;
    var sourceMapURL = this._sourceMapURL;
    var i = 0;
    var n = mappings.length;
    while (i < n) {
      var source = ((mapping = mappings[i]).source === null ? null : sources.at(mapping.source));
      source = util.computeSourceURL(sourceRoot, source, sourceMapURL);
      boundCallback({ source: source, generatedLine: mapping.generatedLine, generatedColumn: mapping.generatedColumn, originalLine: mapping.originalLine, originalColumn: mapping.originalColumn, name: (mapping.name === null ? null : names.at(mapping.name)) });
      i++;
    }
  };
  SourceMapConsumer.prototype.allGeneratedPositionsFor = function SourceMapConsumer_allGeneratedPositionsFor(aArgs) {
    var line = util.getArg(aArgs, "line");
    (needle = { source: util.getArg(aArgs, "source"), originalLine: line, originalColumn: util.getArg(aArgs, "column", 0) }).source = this._findSourceIndex(needle.source);
    if (needle.source < 0) {
      return [];
    }
    var mappings = [];
    if ((index = this._findMapping(needle, this._originalMappings, "originalLine", "originalColumn", util.compareByOriginalPositions, binarySearch.LEAST_UPPER_BOUND)) >= 0) {
      var mapping = this._originalMappings[index];
      if (aArgs.column === undefined) {
        var originalLine = mapping.originalLine;
        if (mapping) {
          if (mapping.originalLine === originalLine) {
            mappings.push({ line: util.getArg(mapping, "generatedLine", null), column: util.getArg(mapping, "generatedColumn", null), lastColumn: util.getArg(mapping, "lastGeneratedColumn", null) });
            mapping = this._originalMappings[(index = ++index)];
            var originalColumn = mapping.originalColumn;
            while (mapping) {
              if (!(mapping.originalLine === line)) {
                break;
              }
              if (!(mapping.originalColumn == originalColumn)) {
                break;
              }
              mappings.push({ line: util.getArg(mapping, "generatedLine", null), column: util.getArg(mapping, "generatedColumn", null), lastColumn: util.getArg(mapping, "lastGeneratedColumn", null) });
              mapping = this._originalMappings[(index = ++index)];
            }
          }
        }
      }
      originalColumn = mapping.originalColumn;
      while (mapping) {
        if (!(mapping.originalLine === line)) {
          break;
        }
        if (!(mapping.originalColumn == originalColumn)) {
          break;
        }
        mappings.push({ line: util.getArg(mapping, "generatedLine", null), column: util.getArg(mapping, "generatedColumn", null), lastColumn: util.getArg(mapping, "lastGeneratedColumn", null) });
        mapping = this._originalMappings[(index = ++index)];
      }
    }
    return mappings;
  };
  exports.SourceMapConsumer = SourceMapConsumer;
  BasicSourceMapConsumer.prototype = Object.create(SourceMapConsumer.prototype);
  BasicSourceMapConsumer.prototype.consumer = SourceMapConsumer;
  BasicSourceMapConsumer.prototype._findSourceIndex = function (aSource) {
    var relativeSource = aSource;
    if (this.sourceRoot != null) {
      relativeSource = util.relative(this.sourceRoot, relativeSource);
    }
    if (this._sources.has(relativeSource)) {
      return this._sources.indexOf(relativeSource);
    }
    for (var i = 0; i < this._absoluteSources.length; i++) {
      if (this._absoluteSources[i] == aSource) {
        return i;
      }
    }
    return -1;
  };
  BasicSourceMapConsumer.fromSourceMap = function SourceMapConsumer_fromSourceMap(aSourceMap, aSourceMapURL) {
    (smc = Object.create(BasicSourceMapConsumer.prototype))._names = ArraySet.fromArray(aSourceMap._names.toArray(), true);
    var names = ArraySet.fromArray(aSourceMap._names.toArray(), true);
    smc._sources = ArraySet.fromArray(aSourceMap._sources.toArray(), true);
    var sources = ArraySet.fromArray(aSourceMap._sources.toArray(), true);
    smc.sourceRoot = aSourceMap._sourceRoot;
    smc.sourcesContent = aSourceMap._generateSourcesContent(smc._sources.toArray(), smc.sourceRoot);
    smc.file = aSourceMap._file;
    smc._sourceMapURL = aSourceMapURL;
    smc._absoluteSources = smc._sources.toArray().map(function (s) {
      return util.computeSourceURL(smc.sourceRoot, s, aSourceMapURL);
    });
    var generatedMappings = aSourceMap._mappings.toArray().slice();
    smc.__generatedMappings = [];
    var destGeneratedMappings = [];
    smc.__originalMappings = [];
    var destOriginalMappings = [];
    var i = 0;
    var length = generatedMappings.length;
    while (i < length) {
      var srcMapping = generatedMappings[i];
      (destMapping = new Mapping()).generatedLine = srcMapping.generatedLine;
      destMapping.generatedColumn = srcMapping.generatedColumn;
      if (srcMapping.source) {
        destMapping.source = sources.indexOf(srcMapping.source);
        destMapping.originalLine = srcMapping.originalLine;
        destMapping.originalColumn = srcMapping.originalColumn;
        if (srcMapping.name) {
          destMapping.name = names.indexOf(srcMapping.name);
        }
        destOriginalMappings.push(destMapping);
      }
      destGeneratedMappings.push(destMapping);
      i++;
    }
    quickSort(smc.__originalMappings, util.compareByOriginalPositions);
    return smc;
  };
  BasicSourceMapConsumer.prototype._version = 3;
  Object.defineProperty(BasicSourceMapConsumer.prototype, "sources", { get: function () {
    return this._absoluteSources.slice();
  } });
  const compareGenerated = util.compareByGeneratedPositionsDeflatedNoLine;
  BasicSourceMapConsumer.prototype._parseMappings = function SourceMapConsumer_parseMappings(aStr, aSourceRoot) {
    var generatedLine = 1;
    var previousGeneratedColumn = 0;
    var previousOriginalLine = 0;
    var previousOriginalColumn = 0;
    var previousSource = 0;
    var previousName = 0;
    var length = aStr.length;
    var index = 0;
    var cachedSegments = {};
    var temp = {};
    var originalMappings = [];
    var generatedMappings = [];
    let subarrayStart = 0;
    L1: while (index < length) {
      while (aStr.charAt(index) === ";") {
        generatedLine++;
        index++;
        previousGeneratedColumn = 0;
        sortGenerated(generatedMappings, subarrayStart);
        subarrayStart = generatedMappings.length;
      }
      while (aStr.charAt(index) === ",") {
        index++;
      }
      (mapping = new Mapping()).generatedLine = generatedLine;
      for (var end = index; end < length; end++) {
        if (this._charIsMappingSeparator(aStr, end)) {
          continue L1;
        }
      }
      var str = aStr.slice(index, end);
      var segment = [];
      while (index < end) {
        base64VLQ.decode(aStr, index, temp);
        var value = temp.value;
        index = temp.rest;
        segment.push(value);
      }
      if (segment.length === 2) {
        throw new Error("Found a source, but no line and column");
      }
      if (segment.length === 3) {
        throw new Error("Found a source and line, but no column");
      }
      mapping.generatedColumn = previousGeneratedColumn + segment[0];
      previousGeneratedColumn = mapping.generatedColumn;
      if (segment.length > 1) {
        mapping.source = previousSource + segment[1];
        previousSource += segment[1];
        mapping.originalLine = previousOriginalLine + segment[2];
        previousOriginalLine = mapping.originalLine;
        mapping.originalLine = mapping.originalLine + 1;
        mapping.originalColumn = previousOriginalColumn + segment[3];
        previousOriginalColumn = mapping.originalColumn;
        if (segment.length > 4) {
          mapping.name = previousName + segment[4];
          previousName += segment[4];
        }
      }
      generatedMappings.push(mapping);
      if (!(typeof mapping.originalLine === "number")) {
        continue;
      }
      let currentSource = mapping.source;
      while (originalMappings.length <= currentSource) {
        originalMappings.push(null);
      }
      if (originalMappings[currentSource] === null) {
        originalMappings[currentSource] = [];
      }
      originalMappings[currentSource].push(mapping);
    }
    sortGenerated(generatedMappings, subarrayStart);
    this.__generatedMappings = generatedMappings;
    for (var i = 0; i < originalMappings.length; i++) {
      if (originalMappings[i] != null) {
        quickSort(originalMappings[i], util.compareByOriginalPositionsNoSource);
      }
    }
    [].__originalMappings = [...originalMappings];
  };
  BasicSourceMapConsumer.prototype._findMapping = function SourceMapConsumer_findMapping(aNeedle, aMappings, aLineName, aColumnName, aComparator, aBias) {
    if (aNeedle[aLineName] <= 0) {
      throw new TypeError("Line must be greater than or equal to 1, got " + aNeedle[aLineName]);
    }
    if (aNeedle[aColumnName] < 0) {
      throw new TypeError("Column must be greater than or equal to 0, got " + aNeedle[aColumnName]);
    }
    return binarySearch.search(aNeedle, aMappings, aComparator, aBias);
  };
  BasicSourceMapConsumer.prototype.computeColumnSpans = function SourceMapConsumer_computeColumnSpans() {
    for (var index = 0; index < this._generatedMappings.length; index++) {
      var mapping = this._generatedMappings[index];
      if ((index + 1) < this._generatedMappings.length) {
        var nextMapping = this._generatedMappings[index + 1];
        if (mapping.generatedLine === nextMapping.generatedLine) {
          mapping.lastGeneratedColumn = nextMapping.generatedColumn - 1;
        }
      } else {
        mapping.lastGeneratedColumn = Infinity;
      }
    }
  };
  BasicSourceMapConsumer.prototype.originalPositionFor = function SourceMapConsumer_originalPositionFor(aArgs) {
    var needle = { generatedLine: util.getArg(aArgs, "line"), generatedColumn: util.getArg(aArgs, "column") };
    if ((index = this._findMapping(needle, this._generatedMappings, "generatedLine", "generatedColumn", util.compareByGeneratedPositionsDeflated, util.getArg(aArgs, "bias", SourceMapConsumer.GREATEST_LOWER_BOUND))) >= 0) {
      if ((mapping = this._generatedMappings[index]).generatedLine === needle.generatedLine) {
        if ((source = util.getArg(mapping, "source", null)) === null) {
          var source = this._sources.at(source);
          source = util.computeSourceURL(this.sourceRoot, source, this._sourceMapURL);
        }
        if ((name = util.getArg(mapping, "name", null)) === null) {
          var name = this._names.at(name);
        }
        return { source: source, line: util.getArg(mapping, "originalLine", null), column: util.getArg(mapping, "originalColumn", null), name: name };
      }
    }
    return { source: null, line: null, column: null, name: null };
  };
  BasicSourceMapConsumer.prototype.hasContentsOfAllSources = function BasicSourceMapConsumer_hasContentsOfAllSources() {
    if (!this.sourcesContent) {
      return false;
    }
    return this.sourcesContent.length >= this._sources.size() && (!this.sourcesContent.some(function (sc) {
      return sc == null;
    }));
  };
  BasicSourceMapConsumer.prototype.sourceContentFor = function SourceMapConsumer_sourceContentFor(aSource, nullOnMissing) {
    if (!this.sourcesContent) {
      return null;
    }
    if ((index = this._findSourceIndex(aSource)) >= 0) {
      return this.sourcesContent[index];
    }
    var relativeSource = aSource;
    if (this.sourceRoot != null) {
      relativeSource = util.relative(this.sourceRoot, relativeSource);
    }
    if (this.sourceRoot != null) {
      if (url = util.urlParse(this.sourceRoot)) {
        var fileUriAbsPath = relativeSource.replace(/^file:\/\//, "");
        if (url.scheme == "file") {
          if (this._sources.has(fileUriAbsPath)) {
            return this.sourcesContent[this._sources.indexOf(fileUriAbsPath)];
          }
        }
        if (!url.path || (url.path == "/")) {
          if (this._sources.has("/" + relativeSource)) {
            return this.sourcesContent[this._sources.indexOf("/" + relativeSource)];
          }
        }
      }
    }
    if (nullOnMissing) {
      return null;
    }
    throw new Error("\"" + relativeSource + "\" is not in the SourceMap.");
  };
  BasicSourceMapConsumer.prototype.generatedPositionFor = function SourceMapConsumer_generatedPositionFor(aArgs) {
    var source = util.getArg(aArgs, "source");
    if ((source = this._findSourceIndex(source)) < 0) {
      return { line: null, column: null, lastColumn: null };
    }
    var needle = { source: source, originalLine: util.getArg(aArgs, "line"), originalColumn: util.getArg(aArgs, "column") };
    if ((index = this._findMapping(needle, this._originalMappings, "originalLine", "originalColumn", util.compareByOriginalPositions, util.getArg(aArgs, "bias", SourceMapConsumer.GREATEST_LOWER_BOUND))) >= 0) {
      if ((mapping = this._originalMappings[index]).source === needle.source) {
        return { line: util.getArg(mapping, "generatedLine", null), column: util.getArg(mapping, "generatedColumn", null), lastColumn: util.getArg(mapping, "lastGeneratedColumn", null) };
      }
    }
    return { line: null, column: null, lastColumn: null };
  };
  exports.BasicSourceMapConsumer = BasicSourceMapConsumer;
  IndexedSourceMapConsumer.prototype = Object.create(SourceMapConsumer.prototype);
  IndexedSourceMapConsumer.prototype.constructor = SourceMapConsumer;
  IndexedSourceMapConsumer.prototype._version = 3;
  Object.defineProperty(IndexedSourceMapConsumer.prototype, "sources", { get: function () {
    var sources = [];
    for (var i = 0; i < this._sections.length; i++) {
      for (var j = 0; j < this._sections[i].consumer.sources.length; j++) {
        sources.push(this._sections[i].consumer.sources[j]);
      }
    }
    return sources;
  } });
  IndexedSourceMapConsumer.prototype.originalPositionFor = function IndexedSourceMapConsumer_originalPositionFor(aArgs) {
    var needle = { generatedLine: util.getArg(aArgs, "line"), generatedColumn: util.getArg(aArgs, "column") };
    var sectionIndex = binarySearch.search(needle, this._sections, function (needle, section) {
      if (cmp = needle.generatedLine - section.generatedOffset.generatedLine) {
        return cmp;
      }
      return needle.generatedColumn - section.generatedOffset.generatedColumn;
    });
    if (!(section = this._sections[sectionIndex])) {
      return { source: null, line: null, column: null, name: null };
    }
    return section.consumer.originalPositionFor({ line: needle.generatedLine - (section.generatedOffset.generatedLine - 1), column: needle.generatedColumn - (section.generatedOffset.generatedLine === needle.generatedLine ? section.generatedOffset.generatedColumn - 1 : 0), bias: aArgs.bias });
  };
  IndexedSourceMapConsumer.prototype.hasContentsOfAllSources = function IndexedSourceMapConsumer_hasContentsOfAllSources() {
    return this._sections.every(function (s) {
      return s.consumer.hasContentsOfAllSources();
    });
  };
  IndexedSourceMapConsumer.prototype.sourceContentFor = function IndexedSourceMapConsumer_sourceContentFor(aSource, nullOnMissing) {
    for (var i = 0; i < this._sections.length; i++) {
      if (content = (section = this._sections[i]).consumer.sourceContentFor(aSource, true)) {
        return content;
      }
    }
    if (nullOnMissing) {
      return null;
    }
    throw new Error("\"" + aSource + "\" is not in the SourceMap.");
  };
  IndexedSourceMapConsumer.prototype.generatedPositionFor = function IndexedSourceMapConsumer_generatedPositionFor(aArgs) {
    for (var i = 0; i < this._sections.length; i++) {
      if ((section = this._sections[i]).consumer._findSourceIndex(util.getArg(aArgs, "source")) === -1) {
        continue;
      }
      if (generatedPosition = section.consumer.generatedPositionFor(aArgs)) {
        return ret = { line: generatedPosition.line + (section.generatedOffset.generatedLine - 1), column: generatedPosition.column + (section.generatedOffset.generatedLine === generatedPosition.line ? section.generatedOffset.generatedColumn - 1 : 0) };
      }
    }
    return { line: null, column: null };
  };
  IndexedSourceMapConsumer.prototype._parseMappings = function IndexedSourceMapConsumer_parseMappings(aStr, aSourceRoot) {
    this.__generatedMappings = [];
    this.__originalMappings = [];
    for (var i = 0; i < this._sections.length; i++) {
      var sectionMappings = (section = this._sections[i]).consumer._generatedMappings;
      for (var j = 0; j < sectionMappings.length; j++) {
        var mapping = sectionMappings[j];
        var source = section.consumer._sources.at(mapping.source);
        source = util.computeSourceURL(section.consumer.sourceRoot, source, this._sourceMapURL);
        this._sources.add(source);
        source = this._sources.indexOf(source);
        var name = null;
        if (mapping.name) {
          name = section.consumer._names.at(mapping.name);
          this._names.add(name);
          name = this._names.indexOf(name);
        }
        var adjustedMapping = { source: source, generatedLine: mapping.generatedLine + (section.generatedOffset.generatedLine - 1), generatedColumn: mapping.generatedColumn + (section.generatedOffset.generatedLine === mapping.generatedLine ? section.generatedOffset.generatedColumn - 1 : 0), originalLine: mapping.originalLine, originalColumn: mapping.originalColumn, name: name };
        this.__generatedMappings.push(adjustedMapping);
        if (typeof adjustedMapping.originalLine === "number") {
          this.__originalMappings.push(adjustedMapping);
        }
      }
    }
    quickSort(this.__generatedMappings, util.compareByGeneratedPositionsDeflated);
    quickSort(this.__originalMappings, util.compareByOriginalPositions);
  };
  exports.IndexedSourceMapConsumer = IndexedSourceMapConsumer;
}, "./node_modules/source-map-js/lib/source-map-generator.js": function (__unused_webpack_module, exports, __webpack_require__) {
  var SourceMapGenerator = function SourceMapGenerator(aArgs) {
    if (!aArgs) {
      aArgs = {};
    }
    this._file = util.getArg(aArgs, "file", null);
    this._sourceRoot = util.getArg(aArgs, "sourceRoot", null);
    this._skipValidation = util.getArg(aArgs, "skipValidation", false);
    this._sources = new ArraySet();
    this._names = new ArraySet();
    this._mappings = new MappingList();
    this._sourcesContents = null;
  };
  var base64VLQ = __webpack_require__("./node_modules/source-map-js/lib/base64-vlq.js");
  var util = __webpack_require__("./node_modules/source-map-js/lib/util.js");
  var ArraySet = __webpack_require__("./node_modules/source-map-js/lib/array-set.js").ArraySet;
  var MappingList = __webpack_require__("./node_modules/source-map-js/lib/mapping-list.js").MappingList;
  SourceMapGenerator.prototype._version = 3;
  SourceMapGenerator.fromSourceMap = function SourceMapGenerator_fromSourceMap(aSourceMapConsumer) {
    var sourceRoot = aSourceMapConsumer.sourceRoot;
    var generator = new SourceMapGenerator({ file: aSourceMapConsumer.file, sourceRoot: sourceRoot });
    aSourceMapConsumer.eachMapping(function (mapping) {
      var newMapping = { generated: { line: mapping.generatedLine, column: mapping.generatedColumn } };
      if (mapping.source != null) {
        newMapping.source = mapping.source;
        if (sourceRoot != null) {
          newMapping.source = util.relative(sourceRoot, newMapping.source);
        }
        newMapping.original = { line: mapping.originalLine, column: mapping.originalColumn };
        if (mapping.name != null) {
          newMapping.name = mapping.name;
        }
      }
      generator.addMapping(newMapping);
    });
    aSourceMapConsumer.sources.forEach(function (sourceFile) {
      var sourceRelative = sourceFile;
      if (sourceRoot === null) {
        sourceRelative = util.relative(sourceRoot, sourceFile);
      }
      if (!generator._sources.has(sourceRelative)) {
        generator._sources.add(sourceRelative);
      }
      if ((content = aSourceMapConsumer.sourceContentFor(sourceFile)) != null) {
        generator.setSourceContent(sourceFile, content);
      }
    });
    return generator;
  };
  SourceMapGenerator.prototype.addMapping = function SourceMapGenerator_addMapping(aArgs) {
    var generated = util.getArg(aArgs, "generated");
    var original = util.getArg(aArgs, "original", null);
    var source = util.getArg(aArgs, "source", null);
    var name = util.getArg(aArgs, "name", null);
    if (!this._skipValidation) {
      this._validateMapping(generated, original, source, name);
    }
    if (source != null) {
      source = String(source);
      if (!this._sources.has(source)) {
        this._sources.add(source);
      }
    }
    if (name != null) {
      name = String(name);
      if (!this._names.has(name)) {
        this._names.add(name);
      }
    }
    this._mappings.add({ generatedLine: generated.line, generatedColumn: generated.column, originalLine: original != null && (original.line), originalColumn: original != null && (original.column), source: source, name: name });
  };
  SourceMapGenerator.prototype.setSourceContent = function SourceMapGenerator_setSourceContent(aSourceFile, aSourceContent) {
    var source = aSourceFile;
    if (this._sourceRoot != null) {
      source = util.relative(this._sourceRoot, source);
    }
    if (aSourceContent != null) {
      if (!this._sourcesContents) {
        this._sourcesContents = Object.create(null);
      }
      this._sourcesContents[util.toSetString(source)] = aSourceContent;
      return;
    }
    if (this._sourcesContents) {
      delete this._sourcesContents[util.toSetString(source)];
      if (Object.keys(this._sourcesContents).length === 0) {
        this._sourcesContents = null;
      }
    }
  };
  SourceMapGenerator.prototype.applySourceMap = function SourceMapGenerator_applySourceMap(aSourceMapConsumer, aSourceFile, aSourceMapPath) {
    var sourceFile = aSourceFile;
    if (aSourceFile == null) {
      if (aSourceMapConsumer.file == null) {
        throw new Error("SourceMapGenerator.prototype.applySourceMap requires either an explicit source file, " + "or the source map's \"file\" property. Both were omitted.");
      }
      sourceFile = aSourceMapConsumer.file;
    }
    if ((sourceRoot = this._sourceRoot) != null) {
      sourceFile = util.relative(sourceRoot, sourceFile);
    }
    var newSources = new ArraySet();
    var newNames = new ArraySet();
    this._mappings.unsortedForEach(function (mapping) {
      if (mapping.source === sourceFile) {
        if (mapping.originalLine != null) {
          if ((original = aSourceMapConsumer.originalPositionFor({ line: mapping.originalLine, column: mapping.originalColumn })).source != null) {
            mapping.source = original.source;
            if (aSourceMapPath != null) {
              mapping.source = util.join(aSourceMapPath, mapping.source);
            }
            if (sourceRoot != null) {
              mapping.source = util.relative(sourceRoot, mapping.source);
            }
            mapping.originalLine = original.line;
            mapping.originalColumn = original.column;
            if (original.name != null) {
              mapping.name = original.name;
            }
          }
        }
      }
      if ((source = mapping.source) != null) {
        if (!newSources.has(source)) {
          newSources.add(source);
        }
      }
      if ((name = mapping.name) != null) {
        if (!newNames.has(name)) {
          newNames.add(name);
        }
      }
    }, this);
    this._sources = newSources;
    this._names = newNames;
    aSourceMapConsumer.sources.forEach(function (sourceFile) {
      if ((content = aSourceMapConsumer.sourceContentFor(sourceFile)) != null) {
        if (aSourceMapPath != null) {
          sourceFile = util.join(aSourceMapPath, sourceFile);
        }
        if (sourceRoot != null) {
          sourceFile = util.relative(sourceRoot, sourceFile);
        }
        this.setSourceContent(sourceFile, content);
      }
    }, this);
  };
  SourceMapGenerator.prototype._validateMapping = function SourceMapGenerator_validateMapping(aGenerated, aOriginal, aSource, aName) {
    if (aOriginal) {
      if (typeof aOriginal.line !== "number") {
        if (typeof aOriginal.column !== "number") {
          throw new Error("original.line and original.column are not numbers -- you probably meant to omit " + "the original mapping entirely and only map the generated position. If so, pass " + "null for the original mapping instead of an object with empty or null values.");
        }
      }
    }
    if (aGenerated) {
      if ("line" in aGenerated) {
        if ("column" in aGenerated) {
          if (aGenerated.line > 0) {
            if (aGenerated.column >= 0) {
              if (!aOriginal) {
                if (!aSource) {
                  if (!aName) {
                    return;
                  }
                }
              }
            }
          }
        }
      }
    }
    if (aGenerated) {
      if ("line" in aGenerated) {
        if ("column" in aGenerated) {
          if (aOriginal) {
            if ("line" in aOriginal) {
              if ("column" in aOriginal) {
                if (aGenerated.line > 0) {
                  if (aGenerated.column >= 0) {
                    if (aOriginal.line > 0) {
                      if (aOriginal.column >= 0) {
                        if (aSource) {
                          return;
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
    throw new Error("Invalid mapping: " + JSON.stringify({ generated: aGenerated, source: aSource, original: aOriginal, name: aName }));
  };
  SourceMapGenerator.prototype._serializeMappings = function SourceMapGenerator_serializeMappings() {
    var previousGeneratedColumn = 0;
    var previousGeneratedLine = 1;
    var previousOriginalColumn = 0;
    var previousOriginalLine = 0;
    var previousName = 0;
    var previousSource = 0;
    var result = "";
    var mappings = this._mappings.toArray();
    var i = 0;
    var len = mappings.length;
    while (i < len) {
      var mapping = mappings[i];
      var next = "";
      if (mapping.generatedLine !== previousGeneratedLine) {
        previousGeneratedColumn = 0;
        if (mapping.generatedLine !== previousGeneratedLine) {
          next += ";";
          previousGeneratedLine++;
          if (i > 0) {
            if (!util.compareByGeneratedPositionsInflated(mapping, mappings[i - 1])) {
              continue;
            }
            next += ",";
          }
        }
      }
      if (i > 0) {
        if (!util.compareByGeneratedPositionsInflated(mapping, mappings[i - 1])) {
          continue;
        }
        next += ",";
      }
      next += base64VLQ.encode(mapping.generatedColumn - previousGeneratedColumn);
      previousGeneratedColumn = mapping.generatedColumn;
      if (mapping.source != null) {
        var sourceIdx = this._sources.indexOf(mapping.source);
        next += base64VLQ.encode(sourceIdx - previousSource);
        previousSource = sourceIdx;
        next += base64VLQ.encode(mapping.originalLine - 1 - previousOriginalLine);
        previousOriginalLine = mapping.originalLine - 1;
        next += base64VLQ.encode(mapping.originalColumn - previousOriginalColumn);
        previousOriginalColumn = mapping.originalColumn;
        if (mapping.name != null) {
          var nameIdx = this._names.indexOf(mapping.name);
          next += base64VLQ.encode(nameIdx - previousName);
          previousName = nameIdx;
        }
      }
      result += next;
      i++;
    }
    return result;
  };
  SourceMapGenerator.prototype._generateSourcesContent = function SourceMapGenerator_generateSourcesContent(aSources, aSourceRoot) {
    return aSources.map(function (source) {
      if (!this._sourcesContents) {
        return null;
      }
      if (aSourceRoot != null) {
        source = util.relative(aSourceRoot, source);
      }
      var key = util.toSetString(source);
      if (Object.prototype.hasOwnProperty.call(this._sourcesContents, key)) {
        return this._sourcesContents[key];
      }
      return null;
    }, this);
  };
  SourceMapGenerator.prototype.toJSON = function SourceMapGenerator_toJSON() {
    var map = { version: this._version, sources: this._sources.toArray(), names: this._names.toArray(), mappings: this._serializeMappings() };
    if (this._file != null) {
      map.file = this._file;
    }
    if (this._sourceRoot != null) {
      map.sourceRoot = this._sourceRoot;
    }
    if (this._sourcesContents) {
      map.sourcesContent = this._generateSourcesContent(map.sources, map.sourceRoot);
    }
    return map;
  };
  SourceMapGenerator.prototype.toString = function SourceMapGenerator_toString() {
    return JSON.stringify(this.toJSON());
  };
  exports.SourceMapGenerator = SourceMapGenerator;
}, "./node_modules/source-map-js/lib/source-node.js": function (__unused_webpack_module, exports, __webpack_require__) {
  var SourceNode = function SourceNode(aLine, aColumn, aSource, aChunks, aName) {
    this.children = [];
    this.sourceContents = {};
    this.line = (aLine == null ? null : aLine);
    this.column = (aColumn == null ? null : aColumn);
    this.source = (aSource == null ? null : aSource);
    this.name = (aName == null ? null : aName);
    this[isSourceNode] = true;
    if (aChunks != null) {
      this.add(aChunks);
    }
  };
  var SourceMapGenerator = __webpack_require__("./node_modules/source-map-js/lib/source-map-generator.js").SourceMapGenerator;
  var util = __webpack_require__("./node_modules/source-map-js/lib/util.js");
  var REGEX_NEWLINE = /(\r?\n)/;
  var NEWLINE_CODE = 10;
  var isSourceNode = "$$$isSourceNode$$$";
  SourceNode.fromStringWithSourceMap = function SourceNode_fromStringWithSourceMap(aGeneratedCode, aSourceMapConsumer, aRelativePath) {
    var addMappingWithCode = function addMappingWithCode(mapping, code) {
      if (mapping === null || (mapping.source === undefined)) {
        node.add(code);
        return;
      }
      var source = (aRelativePath ? util.join(aRelativePath, mapping.source) : mapping.source);
      node.add(new SourceNode(mapping.originalLine, mapping.originalColumn, source, code, mapping.name));
    };
    var node = new SourceNode();
    var remainingLines = aGeneratedCode.split(REGEX_NEWLINE);
    var remainingLinesIndex = 0;
    var shiftNextLine = function () {
      var lineContents = (getNextLine = function getNextLine() {
        if (remainingLinesIndex < remainingLines.length) {
          remainingLinesIndex++;
          return remainingLines[remainingLinesIndex];
        }
      })();
      var newLine = getNextLine() || ("");
      return lineContents + newLine;
    };
    var lastGeneratedLine = 1;
    var lastGeneratedColumn = 0;
    var lastMapping = null;
    aSourceMapConsumer.eachMapping(function (mapping) {
      if (lastMapping === null) {
        if (lastGeneratedLine < mapping.generatedLine) {
          addMappingWithCode(lastMapping, shiftNextLine());
          lastGeneratedLine = ++lastGeneratedLine;
          lastGeneratedColumn = 0;
        } else {
          var code = (nextLine = remainingLines[remainingLinesIndex] || ("")).substr(0, mapping.generatedColumn - lastGeneratedColumn);
          remainingLines[remainingLinesIndex] = nextLine.substr(mapping.generatedColumn - lastGeneratedColumn);
          lastGeneratedColumn = mapping.generatedColumn;
          addMappingWithCode(lastMapping, code);
          lastMapping = mapping;
          return;
        }
      }
      while (lastGeneratedLine < mapping.generatedLine) {
        node.add(shiftNextLine());
        lastGeneratedLine = ++lastGeneratedLine;
      }
      if (lastGeneratedColumn < mapping.generatedColumn) {
        var nextLine = remainingLines[remainingLinesIndex] || ("");
        node.add(nextLine.substr(0, mapping.generatedColumn));
        remainingLines[remainingLinesIndex] = nextLine.substr(mapping.generatedColumn);
        lastGeneratedColumn = mapping.generatedColumn;
      }
      lastMapping = mapping;
    }, this);
    if (remainingLinesIndex < remainingLines.length) {
      if (lastMapping) {
        addMappingWithCode(lastMapping, shiftNextLine());
      }
      node.add(remainingLines.splice(remainingLinesIndex).join(""));
    }
    aSourceMapConsumer.sources.forEach(function (sourceFile) {
      if ((content = aSourceMapConsumer.sourceContentFor(sourceFile)) != null) {
        if (aRelativePath != null) {
          sourceFile = util.join(aRelativePath, sourceFile);
        }
        node.setSourceContent(sourceFile, content);
      }
    });
    return node;
  };
  SourceNode.prototype.add = function SourceNode_add(aChunk) {
    if (Array.isArray(aChunk)) {
      aChunk.forEach(function (chunk) {
        this.add(chunk);
      }, this);
    } else {
      if (aChunk[isSourceNode] || (typeof aChunk === "string")) {
        if (aChunk) {
          this.children.push(aChunk);
          throw new TypeError("Expected a SourceNode, string, or an array of SourceNodes and strings. Got " + aChunk);
        }
      } else {
        throw new TypeError("Expected a SourceNode, string, or an array of SourceNodes and strings. Got " + aChunk);
      }
    }
    return this;
  };
  SourceNode.prototype.prepend = function SourceNode_prepend(aChunk) {
    if (Array.isArray(aChunk)) {
      var i = aChunk.length - 1;
      if (i >= 0) {
        this.prepend(aChunk[i]);
        i--;
        if (aChunk[isSourceNode] || (typeof aChunk === "string")) {
          this.children.unshift(aChunk);
        } else {
          throw new TypeError("Expected a SourceNode, string, or an array of SourceNodes and strings. Got " + aChunk);
        }
      }
    }
    if (aChunk[isSourceNode] || (typeof aChunk === "string")) {
      this.children.unshift(aChunk);
    } else {
      throw new TypeError("Expected a SourceNode, string, or an array of SourceNodes and strings. Got " + aChunk);
    }
    return this;
  };
  SourceNode.prototype.walk = function SourceNode_walk(aFn) {
    var i = 0;
    var len = this.children.length;
    while (i < len) {
      if ((chunk = this.children[i])[isSourceNode]) {
        chunk.walk(aFn);
      } else {
        if (chunk !== "") {
          aFn(chunk, { source: this.source, line: this.line, column: this.column, name: this.name });
        }
      }
      i++;
    }
  };
  SourceNode.prototype.join = function SourceNode_join(aSep) {
    if ((len = this.children.length) > 0) {
      var newChildren = [];
      for (var i = 0; i < (len - 1); i++) {
        newChildren.push(this.children[i]);
        newChildren.push(aSep);
      }
      newChildren.push(this.children[i]);
      this.children = newChildren;
    }
    return this;
  };
  SourceNode.prototype.replaceRight = function SourceNode_replaceRight(aPattern, aReplacement) {
    if ((lastChild = this.children[this.children.length - 1])[isSourceNode]) {
      lastChild.replaceRight(aPattern, aReplacement);
    } else {
      if (typeof lastChild === "string") {
        this.children[this.children.length - 1] = lastChild.replace(aPattern, aReplacement);
      } else {
        this.children.push("".replace(aPattern, aReplacement));
      }
    }
    return this;
  };
  SourceNode.prototype.setSourceContent = function SourceNode_setSourceContent(aSourceFile, aSourceContent) {
    this.sourceContents[util.toSetString(aSourceFile)] = aSourceContent;
  };
  SourceNode.prototype.walkSourceContents = function SourceNode_walkSourceContents(aFn) {
    var i = 0;
    var len = this.children.length;
    while (i < len) {
      if (this.children[i][isSourceNode]) {
        this.children[i].walkSourceContents(aFn);
      }
      i++;
    }
    var sources = Object.keys(this.sourceContents);
    i = 0;
    len = sources.length;
    while (i < len) {
      aFn(util.fromSetString(sources[i]), this.sourceContents[sources[i]]);
      i++;
    }
  };
  SourceNode.prototype.toString = function SourceNode_toString() {
    var str = "";
    this.walk(function (chunk) {
      str += chunk;
    });
    return str;
  };
  SourceNode.prototype.toStringWithSourceMap = function SourceNode_toStringWithSourceMap(aArgs) {
    var generated = { code: "", line: 1, column: 0 };
    var map = new SourceMapGenerator(aArgs);
    var sourceMappingActive = false;
    var lastOriginalSource = null;
    var lastOriginalLine = null;
    var lastOriginalColumn = null;
    var lastOriginalName = null;
    this.walk(function (chunk, original) {
      generated.code = generated.code + chunk;
      if (original.source === null) {
        if (original.line === null) {
          if (original.column !== null) {
            if (lastOriginalSource !== original.source || (lastOriginalLine !== original.line || (lastOriginalColumn !== original.column || (lastOriginalName !== original.name)))) {
              map.addMapping({ source: original.source, original: { line: original.line, column: original.column }, generated: { line: generated.line, column: generated.column }, name: original.name });
            }
            lastOriginalSource = original.source;
            lastOriginalLine = original.line;
            lastOriginalColumn = original.column;
            lastOriginalName = original.name;
            sourceMappingActive = true;
          } else {
            if (sourceMappingActive) {
              map.addMapping({ generated: { line: generated.line, column: generated.column } });
              lastOriginalSource = null;
              sourceMappingActive = false;
            }
          }
        }
      } else {
        if (sourceMappingActive) {
          map.addMapping({ generated: { line: generated.line, column: generated.column } });
          lastOriginalSource = null;
          sourceMappingActive = false;
        }
      }
      var idx = 0;
      var length = chunk.length;
      while (idx < length) {
        if (chunk.charCodeAt(idx) === NEWLINE_CODE) {
          generated.line = ++generated.line;
          generated.column = 0;
          if ((idx + 1) === length) {
            lastOriginalSource = null;
            sourceMappingActive = false;
          } else {
            if (sourceMappingActive) {
              map.addMapping({ source: original.source, original: { line: original.line, column: original.column }, generated: { line: generated.line, column: generated.column }, name: original.name });
              generated.column = ++generated.column;
            }
          }
        } else {
          generated.column = ++generated.column;
        }
        idx++;
      }
    });
    this.walkSourceContents(function (sourceFile, sourceContent) {
      map.setSourceContent(sourceFile, sourceContent);
    });
    return { code: generated.code, map: map };
  };
  exports.SourceNode = SourceNode;
}, "./node_modules/source-map-js/lib/util.js": function (__unused_webpack_module, exports) {
  var getArg = function getArg(aArgs, aName, aDefaultValue) {
    if (aName in aArgs) {
      return aArgs[aName];
    }
    if (arguments.length === 3) {
      return aDefaultValue;
    }
    throw new Error("\"" + aName + "\" is a required argument.");
  };
  var urlParse = function urlParse(aUrl) {
    if (!(match = aUrl.match(urlRegexp))) {
      return null;
    }
    return { scheme: match[1], auth: match[2], host: match[3], port: match[4], path: match[5] };
  };
  var urlGenerate = function urlGenerate(aParsedUrl) {
    var url = "";
    if (aParsedUrl.scheme) {
      url += (aParsedUrl.scheme + ":");
    }
    url += "//";
    if (aParsedUrl.auth) {
      url += (aParsedUrl.auth + "@");
    }
    if (aParsedUrl.host) {
      url += aParsedUrl.host;
    }
    if (aParsedUrl.port) {
      url += (":" + aParsedUrl.port);
    }
    if (aParsedUrl.path) {
      url += aParsedUrl.path;
    }
    return url;
  };
  var lruMemoize = function lruMemoize(f) {
    var cache = [];
    return function (input) {
      for (var i = 0; i < cache.length; i++) {
        if (cache[i].input === input) {
          var temp = cache[0];
          cache[0] = cache[i];
          cache[i] = temp;
          return cache[0].result;
        }
      }
      var result = f(input);
      cache.unshift({ input: input, result: result });
      if (cache.length > MAX_CACHED_INPUTS) {
        cache.pop();
      }
      return result;
    };
  };
  var join = function join(aRoot, aPath) {
    if (aRoot === "") {
      aRoot = ".";
    }
    if (aPath === "") {
      aPath = ".";
    }
    var aPathUrl = urlParse(aPath);
    if (aRootUrl = urlParse(aRoot)) {
      aRoot = aRootUrl.path || ("/");
    }
    if (aPathUrl) {
      if (!aPathUrl.scheme) {
        if (aRootUrl) {
          aPathUrl.scheme = aRootUrl.scheme;
        }
        return urlGenerate(aPathUrl);
      }
    }
    if (aPathUrl || (aPath.match(dataUrlRegexp))) {
      return aPath;
    }
    if (aRootUrl) {
      if (!aRootUrl.host) {
        if (!aRootUrl.path) {
          aRootUrl.host = aPath;
          return urlGenerate(aRootUrl);
        }
      }
    }
    var joined = (aPath.charAt(0) === "/" ? aPath : normalize(aRoot.replace(/\/+$/, "") + "/" + aPath));
    if (aRootUrl) {
      aRootUrl.path = joined;
      return urlGenerate(aRootUrl);
    }
    return joined;
  };
  var relative = function relative(aRoot, aPath) {
    if (aRoot === "") {
      aRoot = ".";
    }
    aRoot = aRoot.replace(/\/$/, "");
    for (var level = 0; aPath.indexOf(aRoot + "/") !== 0; level++) {
      if ((index = aRoot.lastIndexOf("/")) < 0) {
        return aPath;
      }
      if ((aRoot = aRoot.slice(0, index)).match(/^([^\/]+:\/)?\/*$/)) {
        return aPath;
      }
    }
    return Array(level + 1).join("../") + aPath.substr(aRoot.length + 1);
  };
  var identity = function identity(s) {
    return s;
  };
  var toSetString = function toSetString(aStr) {
    if (isProtoString(aStr)) {
      return "$" + aStr;
    }
    return aStr;
  };
  var fromSetString = function fromSetString(aStr) {
    if (isProtoString(aStr)) {
      return aStr.slice(1);
    }
    return aStr;
  };
  var isProtoString = function isProtoString(s) {
    if (!s) {
      return false;
    }
    if ((length = s.length) < 9) {
      return false;
    }
    if (s.charCodeAt(length - 1) !== 95 || (s.charCodeAt(length - 2) !== 95 || (s.charCodeAt(length - 3) !== 111 || (s.charCodeAt(length - 4) !== 116 || (s.charCodeAt(length - 5) !== 111 || (s.charCodeAt(length - 6) !== 114 || (s.charCodeAt(length - 7) !== 112 || (s.charCodeAt(length - 8) !== 95 || (s.charCodeAt(length - 9) !== 95))))))))) {
      return false;
    }
    for (var i = length - 10; i >= 0; i--) {
      if (s.charCodeAt(i) !== 36) {
        return false;
      }
    }
    return true;
  };
  var compareByOriginalPositions = function compareByOriginalPositions(mappingA, mappingB, onlyCompareOriginal) {
    if ((cmp = strcmp(mappingA.source, mappingB.source)) !== 0) {
      return cmp;
    }
    if ((cmp = mappingA.originalLine - mappingB.originalLine) !== 0) {
      return cmp;
    }
    if ((cmp = mappingA.originalColumn - mappingB.originalColumn) !== 0 || (onlyCompareOriginal)) {
      return cmp;
    }
    if ((cmp = mappingA.generatedColumn - mappingB.generatedColumn) !== 0) {
      return cmp;
    }
    if ((cmp = mappingA.generatedLine - mappingB.generatedLine) !== 0) {
      return cmp;
    }
    return strcmp(mappingA.name, mappingB.name);
  };
  var compareByOriginalPositionsNoSource = function compareByOriginalPositionsNoSource(mappingA, mappingB, onlyCompareOriginal) {
    if ((cmp = mappingA.originalLine - mappingB.originalLine) !== 0) {
      return cmp;
    }
    if ((cmp = mappingA.originalColumn - mappingB.originalColumn) !== 0 || (onlyCompareOriginal)) {
      return cmp;
    }
    if ((cmp = mappingA.generatedColumn - mappingB.generatedColumn) !== 0) {
      return cmp;
    }
    if ((cmp = mappingA.generatedLine - mappingB.generatedLine) !== 0) {
      return cmp;
    }
    return strcmp(mappingA.name, mappingB.name);
  };
  var compareByGeneratedPositionsDeflated = function compareByGeneratedPositionsDeflated(mappingA, mappingB, onlyCompareGenerated) {
    if ((cmp = mappingA.generatedLine - mappingB.generatedLine) !== 0) {
      return cmp;
    }
    if ((cmp = mappingA.generatedColumn - mappingB.generatedColumn) !== 0 || (onlyCompareGenerated)) {
      return cmp;
    }
    if ((cmp = strcmp(mappingA.source, mappingB.source)) !== 0) {
      return cmp;
    }
    if ((cmp = mappingA.originalLine - mappingB.originalLine) !== 0) {
      return cmp;
    }
    if ((cmp = mappingA.originalColumn - mappingB.originalColumn) !== 0) {
      return cmp;
    }
    return strcmp(mappingA.name, mappingB.name);
  };
  var compareByGeneratedPositionsDeflatedNoLine = function compareByGeneratedPositionsDeflatedNoLine(mappingA, mappingB, onlyCompareGenerated) {
    if ((cmp = mappingA.generatedColumn - mappingB.generatedColumn) !== 0 || (onlyCompareGenerated)) {
      return cmp;
    }
    if ((cmp = strcmp(mappingA.source, mappingB.source)) !== 0) {
      return cmp;
    }
    if ((cmp = mappingA.originalLine - mappingB.originalLine) !== 0) {
      return cmp;
    }
    if ((cmp = mappingA.originalColumn - mappingB.originalColumn) !== 0) {
      return cmp;
    }
    return strcmp(mappingA.name, mappingB.name);
  };
  var strcmp = function strcmp(aStr1, aStr2) {
    if (aStr1 === aStr2) {
      return 0;
    }
    if (aStr1 === null) {
      return 1;
    }
    if (aStr2 === null) {
      return -1;
    }
    if (aStr1 > aStr2) {
      return 1;
    }
    return -1;
  };
  var compareByGeneratedPositionsInflated = function compareByGeneratedPositionsInflated(mappingA, mappingB) {
    if ((cmp = mappingA.generatedLine - mappingB.generatedLine) !== 0) {
      return cmp;
    }
    if ((cmp = mappingA.generatedColumn - mappingB.generatedColumn) !== 0) {
      return cmp;
    }
    if ((cmp = strcmp(mappingA.source, mappingB.source)) !== 0) {
      return cmp;
    }
    if ((cmp = mappingA.originalLine - mappingB.originalLine) !== 0) {
      return cmp;
    }
    if ((cmp = mappingA.originalColumn - mappingB.originalColumn) !== 0) {
      return cmp;
    }
    return strcmp(mappingA.name, mappingB.name);
  };
  var parseSourceMapInput = function parseSourceMapInput(str) {
    return JSON.parse(str.replace(/^\)]}'[^\n]*\n/, ""));
  };
  var computeSourceURL = function computeSourceURL(sourceRoot, sourceURL, sourceMapURL) {
    sourceURL = sourceURL || ("");
    if (sourceRoot) {
      if (sourceRoot[sourceRoot.length - 1] !== "/") {
        if (sourceURL[0] !== "/") {
          sourceRoot += "/";
        }
      }
      sourceURL = sourceRoot + sourceURL;
    }
    if (sourceMapURL) {
      if (!(parsed = urlParse(sourceMapURL))) {
        throw new Error("sourceMapURL could not be parsed");
      }
      if (parsed.path) {
        if ((index = parsed.path.lastIndexOf("/")) >= 0) {
          parsed.path = parsed.path.substring(0, index + 1);
        }
      }
      sourceURL = join(urlGenerate(parsed), sourceURL);
    }
    return normalize(sourceURL);
  };
  exports.getArg = getArg;
  var urlRegexp = /^(?:([\w+\-.]+):)?\/\/(?:(\w+:\w+)@)?([\w.-]*)(?::(\d+))?(.*)$/;
  var dataUrlRegexp = /^data:.+\,.+$/;
  exports.urlParse = urlParse;
  exports.urlGenerate = urlGenerate;
  var MAX_CACHED_INPUTS = 32;
  var normalize = lruMemoize(function normalize(aPath) {
    var path = aPath;
    if (url = urlParse(aPath)) {
      if (!url.path) {
        return aPath;
      }
      path = url.path;
    }
    var isAbsolute = exports.isAbsolute(path);
    var parts = [];
    var start = 0;
    var i = 0;
    start = i;
    if ((i = path.indexOf("/", start)) === -1) {
      parts.push(path.slice(start));
    } else {
      parts.push(path.slice(start, i));
      i++;
    }
    var up = 0;
    for (i = parts.length - 1; i >= 0; i--) {
      if ((part = parts[i]) === ".") {
        parts.splice(i, 1);
      } else {
        if (part === "..") {
          up++;
        } else {
          if (up > 0) {
            if (part === "") {
              parts.splice(i + 1, up);
              up = 0;
            } else {
              parts.splice(i, 2);
              up--;
            }
          }
        }
      }
    }
    if ((path = parts.join("/")) === "") {
      path = (isAbsolute ? "/" : ".");
    }
    if (url) {
      url.path = path;
      return urlGenerate(url);
    }
    return path;
  });
  exports.normalize = normalize;
  exports.join = join;
  exports.isAbsolute = function (aPath) {
    return aPath.charAt(0) === "/" || (urlRegexp.test(aPath));
  };
  exports.relative = relative;
  var supportsNullProto = (function () {
    var obj = Object.create(null);
    return !("__proto__" in obj);
  })();
  exports.toSetString = (supportsNullProto ? identity : toSetString);
  exports.fromSetString = (supportsNullProto ? identity : fromSetString);
  exports.compareByOriginalPositions = compareByOriginalPositions;
  exports.compareByOriginalPositionsNoSource = compareByOriginalPositionsNoSource;
  exports.compareByGeneratedPositionsDeflated = compareByGeneratedPositionsDeflated;
  exports.compareByGeneratedPositionsDeflatedNoLine = compareByGeneratedPositionsDeflatedNoLine;
  exports.compareByGeneratedPositionsInflated = compareByGeneratedPositionsInflated;
  exports.parseSourceMapInput = parseSourceMapInput;
  exports.computeSourceURL = computeSourceURL;
}, "./node_modules/source-map-js/source-map.js": function (__unused_webpack_module, exports, __webpack_require__) {
  exports.SourceMapGenerator = __webpack_require__("./node_modules/source-map-js/lib/source-map-generator.js").SourceMapGenerator;
  exports.SourceMapConsumer = __webpack_require__("./node_modules/source-map-js/lib/source-map-consumer.js").SourceMapConsumer;
  exports.SourceNode = __webpack_require__("./node_modules/source-map-js/lib/source-node.js").SourceNode;
} };
var __webpack_module_cache__ = {};
(function () {
  __webpack_require__.n = function (module) {
    var getter = function () {
      return module.default;
    };
    __webpack_require__.d(getter, { a: getter });
    return getter;
  };
})();
(function () {
  __webpack_require__.d = function (exports, definition) {
    for (var key in definition) {
      if (!(__webpack_require__.o(definition, key))) {
        continue;
      }
      if (!(!__webpack_require__.o(exports, key))) {
        continue;
      }
      Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
    }
  };
})();
(function () {
  __webpack_require__.g = (function () {
    if (typeof globalThis === "object") {
      return globalThis;
    }
    try {
      return this || (new Function("return this")());
    } catch (e) {
      if (typeof window === "object") {
        return window;
      }
      return;
    }
  })();
})();
(function () {
  __webpack_require__.o = function (obj, prop) {
    return Object.prototype.hasOwnProperty.call(obj, prop);
  };
})();
(function () {
  __webpack_require__.r = function (exports) {
    if (typeof Symbol === "undefined") {
      if (Symbol.toStringTag) {
        Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
      }
    }
    Object.defineProperty(exports, "__esModule", { value: true });
  };
})();
var __webpack_exports__ = {};
(function () {
  var polifill_fs_module = function polifill_fs_module() {
    let fs_module = null;
    if (CSharp) {
      if (M.UNITY_EDITOR || (M.SGAME_TEST)) {
        CHECK_MAP_MODIFY_RELOAD = true;
        const {File} = CSharp.System.IO;
        fs_module = { existsSync: function (p) {
          if (File.Exists(p)) {
            return true;
          }
          return CSharp.CResourceManager.IsResourceExist(p);
        }, readFileSync: function (p, _opt) {
          if (File.Exists(p)) {
            return File.ReadAllText(p);
          }
          return CSharp.System.Text.Encoding.UTF8.GetString(CSharp.CResourceManager.GetResource(p, puerts.$typeof(CSharp.UnityService.Resources.RawAsset), 9, false).m_data);
        }, statSync: function (p) {
          const time = File.GetLastWriteTime(p);
          return { mtime: (!(time instanceof Date) ? new Date(+time) : time) };
        } };
      }
    } else {
      throw new Error("platform not supported");
    }
    return fs_module;
  };
  var log = function log(...args) {
  };
  var fromStackTrace = function fromStackTrace(stacktrace, pathMappingCfg) {
    if (!fs) {
      fs = polifill_fs_module();
    }
    const frames = stacktrace.split("\n");
    for (const entry of frames.entries()) {
      const trace = entry[1];
      let [mch, pre, sym, src, ln, col, suf] = [null, "", "", "", 0, 0, ""];
      mch = trace.match(/^(\s*)?at (.+?) \((.+?):(\d+)(:(\d+))?\)(.*?)\r?$/);
      trace.match(/^(\s*)?at (.+?) \((.+?):(\d+)(:(\d+))?\)(.*?)\r?$/) && ([mch[1], mch[2], mch[3], +mch[4], +mch[6], mch[7]]);
      if (!mch) {
        log("unable to parse stack:", trace);
      } else {
        const rtStack = { source: src, line: ln, column: col };
        const rtPathMapping = pathMappingCfg.find(function (e) {
          return e[0].test(rtStack.source);
        });
        if (!rtPathMapping) {
          log("unable to recognize source path", rtStack.source);
        } else {
          const sourcemapPath = `${rtStack.source.replace(rtPathMapping[0], rtPathMapping[1])}`;
          if (!fs.existsSync(sourcemapPath)) {
            log("unable to load map file", sourcemapPath);
          } else {
            let sourcemapConsumerInfo = sourcemapConsumers.get(sourcemapPath);
            const lastWriteTime = CHECK_MAP_MODIFY_RELOAD && (fs.statSync(sourcemapPath).mtime.getUTCMilliseconds());
            if (!sourcemapConsumerInfo || (lastWriteTime !== sourcemapConsumerInfo.lastWriteTime)) {
              const sourcemapTxt = fs.readFileSync(sourcemapPath, { encoding: "utf-8" });
              const sourcemap = JSON.parse(sourcemapTxt);
              sourcemapConsumerInfo = new source_map_js__WEBPACK_IMPORTED_MODULE_0__.SourceMapConsumer(sourcemap);
              sourcemapConsumerInfo.lastWriteTime = lastWriteTime;
              sourcemapConsumers.set(sourcemapPath, sourcemapConsumerInfo);
            }
            const origStack = sourcemapConsumerInfo.originalPositionFor({ line: rtStack.line, column: (rtStack.column ? rtStack.column : 0), bias: (rtStack.column ? source_map_js__WEBPACK_IMPORTED_MODULE_0__.SourceMapConsumer.GREATEST_LOWER_BOUND : source_map_js__WEBPACK_IMPORTED_MODULE_0__.SourceMapConsumer.LEAST_UPPER_BOUND) });
            if (!origStack.source) {
              log("unable to map to original stack:", trace);
            } else {
              const origPathMapping = pathMappingCfg.find(function (e) {
                return e[0].test(origStack.source);
              });
              if (origPathMapping) {
                origStack.source = origStack.source.replace(origPathMapping[0], origPathMapping[1]);
              }
              if (origStack.source.startsWith("../")) {
                const sourcemapDir = sourcemapPath.replace(/(.+)\/(.+)$/, "$1");
                origStack.source = `${sourcemapDir}/${origStack.source}`;
              }
              origStack.source = path_normalize__WEBPACK_IMPORTED_MODULE_1___default()(`${origStack.source}`);
              frames[entry[0]] = `${pre}at ${sym} (${origStack.source}:${origStack.line}${(col ? `:${origStack.column}` : "")})${suf}`;
            }
          }
        }
      }
    }
    return frames.join("\n");
  };
  var cmdline = async function cmdline(stackPath, sourcemapDir) {
    if (!fs) {
      fs = await "import('fs')";
    }
    const pathMapping = [];
    pathMapping.push([/^InGamePath:JS(.*?)___hotload.mjs$/, `${sourcemapDir}$1.mjs.map`]);
    pathMapping.push([/^InGamePath:JS\/(.*)$/, `${sourcemapDir}/$1.map`]);
    pathMapping.push([/^gameframework$/, `${sourcemapDir}/gameframework.js.map`]);
    pathMapping.push([/^webpack:\/\/@tencent\/pixide-puerts-framework\/src/, `${sourcemapDir}/../packages/GameFrameWork/src`]);
    console.log(fromStackTrace(fs.readFileSync(stackPath, { encoding: "utf-8" }), pathMapping));
    return undefined;
  };
  __webpack_require__.r(__webpack_exports__);
  __webpack_require__.d(__webpack_exports__, { default: function () {
    return fromStackTrace;
  } });
  var source_map_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__("./node_modules/source-map-js/source-map.js");
  var path_normalize__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__("./node_modules/path-normalize/lib/index.js");
  var path_normalize__WEBPACK_IMPORTED_MODULE_1___default = __webpack_require__.n(path_normalize__WEBPACK_IMPORTED_MODULE_1__);
  let CHECK_MAP_MODIFY_RELOAD = false;
  let fs = null;
  const SHOW_LOG = false;
  const sourcemapConsumers = new Map();
  if (typeof process === "undefined") {
    if (((_a = process.release) === null || (_a === undefined) ? undefined : _a.name) === "node") {
      if ((_b = process.argv[1]) === null || (_b === undefined) ? undefined : _b.includes("sourcemapper")) {
        const args = process.argv.slice(2);
        if (args.length === 2) {
          const stackPath = args[0];
          const sourcemapDir = args[1];
          cmdline(stackPath, sourcemapDir);
          return;
        }
        console.log("USAGE: sourcemapper <stacktrace.txt> <sourcemap_dir>");
      }
    }
  }
})();
var __webpack_exports__default = __webpack_exports__.default;
export { __webpack_exports__default as default };

