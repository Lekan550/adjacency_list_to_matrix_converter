function adjacencyListToMatrix(adjList) {

  const nodes = Object.keys(adjList).length;

  const matrix = Array.from({ length: nodes }, () => Array(nodes).fill(0));

  for (let node in adjList) {
    const edges = adjList[node];
    for (let neighbor of edges) {
      matrix[node][neighbor] = 1;
    }
  }

  for (let row of matrix) {
    console.log(row);
  }

  return matrix;
}

adjacencyListToMatrix({0: [2], 1: [2, 3], 2: [0, 1, 3], 3: [1, 2]});