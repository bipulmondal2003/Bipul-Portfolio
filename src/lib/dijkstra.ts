export type GraphNode = { id: string; label: string; x: number; y: number };
export type GraphEdge = [string, string];

/** Euclidean distance between two nodes; used as the edge weight. */
export function distance(a: GraphNode, b: GraphNode): number {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

/**
 * Dijkstra's shortest path over an undirected, weighted graph.
 * Returns the node ids from `source` to `target` and the total distance,
 * or null if the target cannot be reached.
 */
export function shortestPath(
  nodes: GraphNode[],
  edges: GraphEdge[],
  source: string,
  target: string,
): { path: string[]; distance: number } | null {
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const adjacency = new Map<string, { to: string; w: number }[]>();
  for (const n of nodes) adjacency.set(n.id, []);

  for (const [a, b] of edges) {
    const na = byId.get(a);
    const nb = byId.get(b);
    if (!na || !nb) continue;
    const w = distance(na, nb);
    adjacency.get(a)!.push({ to: b, w });
    adjacency.get(b)!.push({ to: a, w });
  }

  const dist = new Map<string, number>(nodes.map((n) => [n.id, Infinity]));
  const prev = new Map<string, string | null>(nodes.map((n) => [n.id, null]));
  const unvisited = new Set(nodes.map((n) => n.id));
  if (!byId.has(source) || !byId.has(target)) return null;
  dist.set(source, 0);

  while (unvisited.size > 0) {
    let current: string | null = null;
    let best = Infinity;
    for (const id of unvisited) {
      const d = dist.get(id)!;
      if (d < best) {
        best = d;
        current = id;
      }
    }
    if (current === null) break; // remaining nodes are unreachable
    if (current === target) break;
    unvisited.delete(current);

    for (const { to, w } of adjacency.get(current)!) {
      if (!unvisited.has(to)) continue;
      const alt = best + w;
      if (alt < dist.get(to)!) {
        dist.set(to, alt);
        prev.set(to, current);
      }
    }
  }

  if (!Number.isFinite(dist.get(target)!)) return null;

  const path: string[] = [];
  let step: string | null = target;
  while (step !== null) {
    path.unshift(step);
    step = prev.get(step) ?? null;
  }
  return { path, distance: dist.get(target)! };
}
