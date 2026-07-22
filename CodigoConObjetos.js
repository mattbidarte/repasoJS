//--------------------------

function createUser(name) {
  const discordName = "@" + name;

  let reputation = 0;
  const getReputation = () => reputation;
  const giveReputation = () => {
    reputation++;
  };

  return { name, discordName, getReputation, giveReputation };
}

const matt = createUser("matt");
matt.giveReputation();
matt.giveReputation();

console.log({
  discordname: matt.discordName,
  reputation: matt.getReputation(),
});
