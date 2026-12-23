// v = [niveau normalisé, fréquence dominante normalisée, 8 fractions d'énergie].

function distance(a, b) {
  let sum = 0;
  for (let i = 0; i < a.length; i++) {
    const diff = a[i] - b[i];
    sum += diff * diff;
  }
  return Math.sqrt(sum);
}

function classify(samples, v, k, maxDistance) {
  if (!Array.isArray(samples) || samples.length < k) {
    throw new Error('Nombre d’exemples insuffisant pour k = ' + k + '.');
  }

  // Calcul des distances sans modifier le tableau initial
  const distances = samples.map(sample => ({
    label: sample.label,
    d: distance(sample.v, v)
  }));

  // Tri par distance croissante
  distances.sort((x, y) => x.d - y.d);

  // Distance au plus proche voisin
  const nearestDistance = distances[0].d;

  // Sélection des k plus proches voisins et comptage des votes
  const votes = [0, 0, 0];
  for (let i = 0; i < k; i++) {
    votes[distances[i].label]++;
  }

  // Rejet si la distance dépasse le seuil
  if (nearestDistance > maxDistance) {
    return { label: -1, votes, d: nearestDistance };
  }

  // Recherche d'une majorité stricte (> k / 2)
  let predictedLabel = -1;
  for (let c = 0; c < votes.length; c++) {
    if (votes[c] > k / 2) {
      predictedLabel = c;
      break;
    }
  }

  return { label: predictedLabel, votes, d: nearestDistance };
}
