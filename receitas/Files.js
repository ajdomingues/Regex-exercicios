const fs = require('fs')

const read = nomeArquivo =>
    fs.readFileSync(`${_dirname}/originais/${nomeArquivo}`, { encoding: 'utf8' })


const write = (nomeArquivo, conteudo) => {
    const dirname = `${_dirname}/alterados`
    if (!fs.existsSync(dirname)) {
        fs.mkdirSync(dirname)
    }
    fs.writeFileSync(`${dirname}/${nomeArquivo}`, conteudo, { encoding: 'utf-8' })
}

module.exports={read, write}