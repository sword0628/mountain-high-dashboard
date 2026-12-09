const opposite = {N: 'S', S: 'N', E: 'W', W: 'E'};

function junction(label) {
  return label?.replace(/\b((?:I|CA|US|SR)[ -]?\d+) [NSEW]\b/g, '$1');
}

function reverseGeometry(geometry) {
  if (Array.isArray(geometry)) return geometry.slice().reverse();
  if (Array.isArray(geometry?.coordinates)) return {...geometry, coordinates: geometry.coordinates.slice().reverse()};
  return geometry;
}

export function reverseSegments(segments) {
  return [...segments].reverse().map(segment => ({
    ...segment,
    start: junction(segment.end),
    end: junction(segment.start),
    startLat: segment.endLat,
    startLon: segment.endLon,
    endLat: segment.startLat,
    endLon: segment.startLon,
    postmileStart: segment.postmileEnd,
    postmileEnd: segment.postmileStart,
    direction: opposite[segment.direction] ?? segment.direction,
    geometry: reverseGeometry(segment.geometry),
    ...(segment.aliases && {aliases: segment.aliases.map(alias => ({...alias, direction: opposite[alias.direction] ?? alias.direction}))}),
  }));
}
