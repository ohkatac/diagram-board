<script>
	import icon from '$lib/assets/app-header.svg';
</script>

<div class="wrap">
	<div class="left">
		<a href="/"><img src={icon} alt="Cat" /></a>
	</div>
	<div class="right">
		<a href="/login">Login</a>
	</div>
</div>

<style>
	.wrap {
		height: 100%;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0 12px;
	}
	.left {
		display: flex;
		align-items: center;
		gap: 8px;
    height: 100%;

    a {
      height: 100%;
      img { 
        height: 100%;
        width: auto;
      }
    }
	}
	.right a {
		text-decoration: none;
		color: #2563eb;
	}
</style>
