const champions = require("../data/champions.json");

module.exports = {
  name: "pick",
  execute(message, args) {
    const rota = args[0]?.toLowerCase();

    if (!rota) {
      message.channel.send(
        "❌ Use: `!pick top | jungle | mid | adc | support`"
      );
      return;
    }

    const lista = champions.filter(champ =>
      champ.roles.some(role => role.toLowerCase() === rota)
    );

    if (lista.length === 0) {
      message.channel.send(
        `😔 Não achei campeões para a rota **${rota}**`
      );
      return;
    }

    const escolhido =
      lista[Math.floor(Math.random() * lista.length)];

    message.channel.send(
      `🎯 **${rota.toUpperCase()}** → Joga de **${escolhido.name}**`
    );
  }
};
