const champions = require("../data/champions.json");

const roles = ["Top", "JG", "Mid", "ADC", "Sup"];

function randomFromArray(array) {
  return array[Math.floor(Math.random() * array.length)];
}

module.exports = {
  name: "comp",
  execute(message) {
    const usados = [];
    const resultado = {};

    for (const role of roles) {
      const candidatos = champions.filter(
        champ =>
          champ.roles.includes(role) &&
          !usados.includes(champ.id)
      );

      if (candidatos.length === 0) {
        message.channel.send(
          `❌ Não encontrei campeões para a rota **${role}**`
        );
        return;
      }

      const escolhido = randomFromArray(candidatos);

      usados.push(escolhido.id);
      resultado[role] = escolhido.name;
    }

    message.channel.send(
`🧩 **COMPOSIÇÃO GERADA**

🛡️ **Top:** ${resultado.Top}
🌲 **Jungle:** ${resultado.JG}
🔥 **Mid:** ${resultado.Mid}
🏹 **ADC:** ${resultado.ADC}
💖 **Support:** ${resultado.Sup}`
    );
  }
};
