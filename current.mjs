#!/usr/bin/env node

import yargs from 'yargs';
import { hideBin } from 'yargs/helpers';
import { formatISO, addDays, addMonths, addYears, subDays, subMonths, subYears } from 'date-fns';

const argv = yargs(hideBin(process.argv))
.command('current', 'Показать текущую дату и время', (yargs) => {
  return yargs
    .option('year', { alias: 'y', type: 'boolean', description: 'Вывести только текущий год', })
    .option('month', { alias: 'm', type: 'boolean', description: 'Вывести только текущий месяц (1-12)', })
    .option('date', { alias: 'd', type: 'boolean', description: 'Вывести только текущий день месяца (1-31)', });
})

.command('add', 'Добавить время к текущей дате', (yargs) => {
  return yargs
    .option('day', { alias: 'd', type: 'number', description: 'Добавить указанное количество дней', })
    .option('month', { alias: 'M', type: 'number', description: 'Добавить указанное количество месяцев', })
    .option('year', { alias: 'y', type: 'number', description: 'Добавить указанное количество лет', });
})

.command('sub', 'Вычесть время из текущей даты', (yargs) => {
  return yargs
    .option('day', { alias: 'd', type: 'number', description: 'Вычесть указанное количество дней', })
    .option('month', { alias: 'M', type: 'number', description: 'Вычесть указанное количество месяцев', })
    .option('year', { alias: 'y', type: 'number', description: 'Вычесть указанное количество лет', });
})

  .demandCommand(1, 'Укажите команду: current, add или sub')
  .strict()
  .help()
  .argv;

const now = new Date();

const outputISO = (date) => {
  console.log(formatISO(date, { representation: 'complete' }));
};

switch (argv._[0]) {
  case 'current':
    if (argv.year) {
      console.log(now.getFullYear());
    } else if (argv.month) {
      console.log(now.getMonth() + 1); 
    } else if (argv.date) {
      console.log(now.getDate());
    } else {
      outputISO(now);
    }
    break;

  case 'add':
    let result = new Date(now);
    if (argv.day !== undefined) result = addDays(result, argv.day);
    if (argv.month !== undefined) result = addMonths(result, argv.month);
    if (argv.year !== undefined) result = addYears(result, argv.year);
    outputISO(result);
    break;

  case 'sub':
    let result1 = new Date(now);
    if (argv.day !== undefined) result1 = subDays(result1, argv.day);
    if (argv.month !== undefined) result1 = subMonths(result1, argv.month);
    if (argv.year !== undefined) result1 = subYears(result1, argv.year);
    outputISO(result1);
    break;

  default:
    console.error('Неизвестная команда');
    process.exit(1);
}
