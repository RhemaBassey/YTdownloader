 function handleSearch(e){
      e.preventDefault();
      const q = document.getElementById('searchInput').value.trim();
      if(!q){
        // subtle shake to indicate empty input
        const el = document.querySelector('.search');
        el.animate([
          { transform: 'translateX(0)' },
          { transform: 'translateX(-6px)' },
          { transform: 'translateX(6px)' },
          { transform: 'translateX(0)' }
        ], { duration: 260, iterations: 1 });
        return;
      }

      // demo behaviour: open Google search in a new tab. Replace this with your search endpoint.
      // const url = 'https://www.ss' + encodeURIComponent(q);
 
      let searchQUery = q.substring(q.indexOf('y'));

      const url = 'https://www.ss' + searchQUery;

      window.open(url, '_blank');
    }