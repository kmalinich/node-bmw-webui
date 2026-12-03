<!DOCTYPE html>
<html lang="en">
	<head>
		<?php include './include/head.php'; ?>
		<link rel="stylesheet" type="text/css" href="css/dash2.css">
	</head>

	<body>
		<?php include './include/navbar.php'; ?>

		<div class="container-fluid">
			<!-- Engine -->
			<h3>Engine</h3>
			<div class="row">
				<div class="col-6" id="engine-throttle-pedal"></div>
				<div class="col-6" id="engine-lambda-lambda"></div>
				<div class="col-6" id="engine-torque_value-after_interventions"></div>
				<div class="col-6" id="engine-horsepower-after_interventions"></div>
			</div>


			<h3>Torque %</h3>
			<div class="row">
				<div class="col-6" id="vehicle-dsc-torque_intervention_asc"></div>
				<div class="col-6" id="vehicle-dsc-torque_intervention_asc_lm"></div>
				<div class="col-6" id="vehicle-dsc-torque_intervention_msr"></div>
				<div class="col-6" id="engine-torque-output"></div>
				<div class="col-6" id="engine-torque-before_interventions"></div>
				<div class="col-6" id="engine-torque-after_interventions"></div>
			</div>

			<h3>Temperatures</h3>
			<div class="row">
				<div class="col-6" id="temperature-coolant-c"></div>
				<div class="col-6" id="temperature-oil-c"></div>
				<div class="col-6" id="temperature-intake-c"></div>
				<div class="col-6" id="temperature-exhaust-c"></div>
			</div>

			<!-- Ignition/power/voltage/etc -->
			<h3>Voltage/power</h3>
				<div class="row">
				<div class="col-6" id="dme-voltage"></div>
				<div class="col-6" id="lcm-voltage-terminal_30"></div>
				<div class="col-6" id="engine-ac-request"></div>
				<div class="col-6" id="engine-ac-torque"></div>
			</div>

			<!-- OBC data -->
			<h3>OBC</h3>
				<div class="row">
				<div class="col-6" id="obc-average_speed-mph"></div>
				<div class="col-6" id="obc-consumption-c1-mpg"></div>
				<div class="col-6" id="obc-consumption-c2-mpg"></div>
				<!-- <div class="col-6" id="fuel-consumption"></div> -->
				<div class="col-6" id="fuel-level"></div>
				<div class="col-6" id="fuel-pump-percent"></div>
				<div class="col-6" id="obc-range-mi"></div>
			</div>

			<h3>Wheel speeds</h3>
			<!-- Wheel speeds -->
			<div class="row">
				<div class="col-6" id="vehicle-wheel_speed-front-left"></div>
				<div class="col-6" id="vehicle-wheel_speed-front-right"></div>
				<div class="col-6" id="vehicle-wheel_speed-rear-left"></div>
				<div class="col-6" id="vehicle-wheel_speed-rear-right"></div>
			</div>

			<!-- Steering -->
			<h3>Steering</h3>
			<div class="row">
				<div class="col-6" id="vehicle-steering-angle"></div>
			</div>
		</div>
	</body>

	<script type="text/javascript">
		window.pageView    = 'dash';
		window.dashVersion = 2;
	</script>

	<?php include './include/js.php'; ?>

	<script src="js/node-bmw.js"></script>
	<script src="js/dash.js"></script>
	<script src="js/dash2.mjs" type="module"></script>
</html>
