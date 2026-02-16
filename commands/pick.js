const { EmbedBuilder } = require("discord.js");
const champions = require("../data/champions.json");

// Mapeia texto do usuário → role do JSON
const roleMap = {
  top: "Top",
  jg: "JG",
  jungle: "JG",
  mid: "Mid",
  adc: "ADC",
  bot: "ADC",
  sup: "Sup",
  support: "Sup"
};

function randomFromArray(array) {
  return array[Math.floor(Math.random() * array.length)];
}

module.exports = {
  name: "pick",

  execute(message, args) {
    const inputRole = args[0]?.toLowerCase();

    if (!inputRole || !roleMap[inputRole]) {
      message.channel.send(
        "❌ Use: `!pick top | jg | mid | adc | sup`"
      );
      return;
    }

    const role = roleMap[inputRole];

    const candidatos = champions.filter(champ =>
      champ.roles.includes(role)
    );

    if (candidatos.length === 0) {
      message.channel.send(
        `❌ Nenhum campeão encontrado para **${role}**`
      );
      return;
    }

    const escolhido = randomFromArray(candidatos);

    const splashUrl =
      `https://ddragon.leagueoflegends.com/cdn/img/champion/splash/${escolhido.id}_0.jpg`;

    const embed = new EmbedBuilder()
      .setTitle("🎯 Pick Aleatório")
      .setColor(0xf1c40f)
      .setDescription(
        `${emojiByRole(role)} **${role}:** ${escolhido.name}\n*${escolhido.title}*`
      )
      .setImage(splashUrl);

    message.channel.send({ embeds: [embed] });
  }
};

// Emoji por rota
function emojiByRole(role) {
  return {
    Top: "🛡️",
    JG: "🌲",
    Mid: "🔥",
    ADC: "🏹",
    Sup: "💖"
  }[role];
}
