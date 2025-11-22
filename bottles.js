const lyrics = []; // Create an empty list to hold the lyrics

// Loop from 99 down to 1
for (let i = 99; i > 0; i--) {
  const next = i - 1; // Calculate the next number of bottles

  // Add the first line of the verse
  lyrics.push(`${i} bottle${i !== 1 ? 's' : ''} of beer on the wall, ${i} bottle${i !== 1 ? 's' : ''} of beer.`);

  // Add the second line of the verse
  lyrics.push(`Take one down and pass it around, ${next > 0 ? next + ' bottle' + (next !== 1 ? 's' : '') : 'no more bottles'} of beer on the wall.\n`);
}

// Add the final verse when there are no bottles left
lyrics.push(`No more bottles of beer on the wall, no more bottles of beer.`);
lyrics.push(`Go to the store and buy some more, 99 bottles of beer on the wall.`);

// Show the lyrics in the <pre> element
document.getElementById("lyrics").textContent = lyrics.join('\n');