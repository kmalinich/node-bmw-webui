import JustGage from './justgage.esm.js';


const gaugeSizes = {
	small  : 254,
	medium : 254,
	large  : 372,
	xl     : 385,

	landscape2 : 490,
	landscape4 : 254,
};


function createGauge(id, label = null, symbol = '%', max = 100, min = 0, ...rest) {
	if (label === null) label = id;

	let decimals = 0;
	switch (symbol) {
		case 'MPG' :
		case 'MPH' :
		case 'V'   : decimals = 1; break;

		case 'λ' : decimals = 2; break;
	}

	const gaugeOptions = {
		id,
		min,
		max,

		title  : label,
		label  : symbol,
		// symbol : ` ${symbol}`,

		decimals,

		donut           : true,
		donutStartAngle : 300,

		valueMinFontSize : 10,
		labelMinFontSize : 32,

		gaugeColor : '#333',

		titleFontFamily : '"Roboto", sans-serif',
		labelFontFamily : '"Roboto", sans-serif',
		valueFontFamily : '"Roboto", sans-serif',

		titleFontWeight : 'thin',
		labelFontWeight : 'normal',
		valueFontWeight : 'thin',

		valueFontColor : '#ffffff',

		pointer        : true,
		pointerOptions : {
			color          : '#000',
			stroke         : '#fff',
			toplength      : 0,
			bottomlength   : 5,
			bottomwidth    : 4,
			stroke_width   : 1,
		},

		levelColors : [
			'#090',
			'#e67e22',
			'#ff0000',
		],

		customSectors : {
			percents : true,
			ranges   : [
				{ lo: 0,  hi: 33,  color: '#090'    },
				{ lo: 34, hi: 66,  color: '#e67e22' },
				{ lo: 67, hi: 100, color: '#ff0000' },
			],
		},

		showInnerShadow : true,

		startAnimationTime   : 250,
		refreshAnimationTime : 100,

		counter        : true,

		relativeGaugeSize : true,
		// height : 250,
	};

	for (const restObj of rest) {
		for (const restArg in restObj) {
			gaugeOptions[restArg] = restObj[restArg];
		}
	}

	gauges[id] = new JustGage(gaugeOptions);
}


createGauge('engine-throttle-pedal', 'Ped');

createGauge('engine-torque_value-after_interventions', 'Output', 'lb-ft', 400);
createGauge('engine-horsepower-after_interventions',   'Output', 'HP',    400);
createGauge('engine-lambda-lambda',                    'Lambda', 'λ',    1.25, 0.75, { differential : true });

createGauge('vehicle-dsc-torque_intervention_asc',    'ASC');
createGauge('vehicle-dsc-torque_intervention_asc_lm', 'ASC LM');
createGauge('vehicle-dsc-torque_intervention_msr',    'MSR');

createGauge('engine-torque-output',               'Out');
createGauge('engine-torque-before_interventions', 'Before');
createGauge('engine-torque-after_interventions',  'After');

createGauge('temperature-coolant-c', 'Coolant', '°C', 100, 60);
createGauge('temperature-oil-c',     'Oil',     '°C', 100, 60);
createGauge('temperature-intake-c',  'Intake',  '°C', 40);
createGauge('temperature-exhaust-c', 'Exhaust', '°C', 900, 300);

createGauge('dme-voltage',             'DME', 'V', 16, 12);
createGauge('lcm-voltage-terminal_30', 'LCM', 'V', 16, 12);

createGauge('engine-ac-request', 'AC req');
createGauge('engine-ac-torque',  'AC torque');

createGauge('obc-average_speed-mph', 'Avg', 'MPH', 85);

createGauge('obc-consumption-c1-mpg', 'Avg1', 'MPG', 35);
createGauge('obc-consumption-c2-mpg', 'Avg2', 'MPG', 35);

createGauge('fuel-level', 'Fuel');
createGauge('fuel-pump-percent', 'EKP');
createGauge('obc-range-mi', 'Range', 'mi', 500);

createGauge('vehicle-wheel_speed-front-left',  'FL', 'kph', 240);
createGauge('vehicle-wheel_speed-front-right', 'FR', 'kph', 240);
createGauge('vehicle-wheel_speed-rear-left',   'RL', 'kph', 240);
createGauge('vehicle-wheel_speed-rear-right',  'RR', 'kph', 240);

createGauge('vehicle-steering-angle', 'Steering', '°', 675, -675, { differential : true });
