const { EmbedBuilder } = require("discord.js");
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
      const disponiveis = champions.filter(
        champ =>
          champ.roles.includes(role) &&
          !usados.includes(champ.id)
      );

      if (disponiveis.length === 0) {
        message.channel.send(
          `❌ Não há campeões suficientes para a rota **${role}**`
        );
        return;
      }

      const escolhido = randomFromArray(disponiveis);
      usados.push(escolhido.id);
      resultado[role] = escolhido;
    }

    const splashUrl =
      `https://ddragon.leagueoflegends.com/cdn/img/champion/splash/${resultado.Mid.id}_0.jpg`;

    const embed = new EmbedBuilder()
      .setTitle("🧩 Composição Gerada")
      .setColor(0x0ac8b9)
      .setDescription(
`🛡️ **Top:** ${resultado.Top.name}
🌲 **Jungle:** ${resultado.JG.name}
🔥 **Mid:** ${resultado.Mid.name}
🏹 **ADC:** ${resultado.ADC.name}
💖 **Support:** ${resultado.Sup.name}`
      )
      .setImage(splashUrl)
      .setFooter({ text: "Boa sorte na soloQ 👊" });

    message.channel.send({ embeds: [embed] });
  }
};
