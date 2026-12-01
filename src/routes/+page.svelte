<script lang="ts">
	import type { ActionData } from './$types';
  let { form }: { form: ActionData } = $props();
</script>

<h1>Find your nook</h1>

<form action="?/classify" method="POST">
  <div class="form-group">
    <label for="title">Title</label>
    <input type="text" name="title" id="title" value={form?.title ?? ''} />
  </div>
  <div class="form-group">
    <label for="story">Story</label>
    <textarea name="story" rows="10" cols="50" value={typeof form?.story === 'string' ? form.story : ''}></textarea>
  </div>
  <div class="form-group">
    <label for="summary">Brief summary</label>
    <input type="text" name="summary" id="summary" value={form?.summary ?? ''} />
  </div>
  <button formaction="?/classify">Find your Nook</button>
</form>

{#if form?.success}
  <p>Successfully classified your story!</p>
  <p>Title: {form?.title}</p>
  <p>Story: {form?.story}</p>
  <p>Summary: {form?.summary}</p>
  <p>Genre: {form?.classification?.genre.choice} ({Math.round((form?.classification?.genre.confidence ?? 0) * 100)}% confidence)</p>
  <p>Subgenre: {form?.classification?.subgenre.choice} ({Math.round((form?.classification?.subgenre.confidence ?? 0) * 100)}% confidence)</p>
{/if}

<style>
  label {
    display: block;
  }
  .form-group {
    margin-bottom: 1rem;
  }
</style>