$(document).ready(function() {
  
  // --- DATOS DE LAS CANCIONES ---
  const tracks = [
      {
        name: "Show",
        artist: "Ado",
  cover: "Adoshow.jpg",
  source: "ado-show.flac",
        url: "https://www.youtube.com/watch?v=pgXpM4l_MwI&t=2s",
        favorited: false
      },
      {
        name: "Everybody Knows",
        artist: "Leonard Cohen",
        cover: "https://raw.githubusercontent.com/muhammederdem/mini-player/master/img/2.jpg",
        source: "https://raw.githubusercontent.com/muhammederdem/mini-player/master/mp3/2.mp3",
        url: "https://www.youtube.com/watch?v=Lin-a2lTelg",
        favorited: true
      },
      {
        name: "Extreme Ways",
        artist: "Moby",
        cover: "https://raw.githubusercontent.com/muhammederdem/mini-player/master/img/3.jpg",
        source: "https://raw.githubusercontent.com/muhammederdem/mini-player/master/mp3/3.mp3",
        url: "https://www.youtube.com/watch?v=ICjyAe9S54c",
        favorited: false
      },
      {
        name: "Butterflies",
        artist: "Sia",
        cover: "https://raw.githubusercontent.com/muhammederdem/mini-player/master/img/4.jpg",
        source: "https://raw.githubusercontent.com/muhammederdem/mini-player/master/mp3/4.mp3",
        url: "https://www.youtube.com/watch?v=kYgGwWYOd9Y",
        favorited: false
      },
      {
        name: "The Final Victory",
        artist: "Haggard",
        cover: "https://raw.githubusercontent.com/muhammederdem/mini-player/master/img/5.jpg",
        source: "https://raw.githubusercontent.com/muhammederdem/mini-player/master/mp3/5.mp3",
        url: "https://www.youtube.com/watch?v=0WlpALnQdN8",
        favorited: true
      },
      {
        name: "Genius ft. Sia, Diplo, Labrinth",
        artist: "LSD",
        cover: "https://raw.githubusercontent.com/muhammederdem/mini-player/master/img/6.jpg",
        source: "https://raw.githubusercontent.com/muhammederdem/mini-player/master/mp3/6.mp3",
        url: "https://www.youtube.com/watch?v=HhoATZ1Imtw",
        favorited: false
      },
      {
        name: "The Comeback Kid",
        artist: "Lindi Ortega",
        cover: "https://raw.githubusercontent.com/muhammederdem/mini-player/master/img/7.jpg",
        source: "https://raw.githubusercontent.com/muhammederdem/mini-player/master/mp3/7.mp3",
        url: "https://www.youtube.com/watch?v=me6aoX0wCV8",
        favorited: true
      },
      {
        name: "Overdose",
        artist: "Grandson",
        cover: "https://raw.githubusercontent.com/muhammederdem/mini-player/master/img/8.jpg",
        source: "https://raw.githubusercontent.com/muhammederdem/mini-player/master/mp3/8.mp3",
        url: "https://www.youtube.com/watch?v=00-Rl3Jlx-o",
        favorited: false
      },
      {
        name: "Rag'n'Bone Man",
        artist: "Human",
        cover: "https://raw.githubusercontent.com/muhammederdem/mini-player/master/img/9.jpg",
        source: "https://raw.githubusercontent.com/muhammederdem/mini-player/master/mp3/9.mp3",
        url: "https://www.youtube.com/watch?v=L3wKzyIN1yk",
        favorited: false
      }
  ];

  // --- VARIABLES ---
  let audio = new Audio();
  let currentTrackIndex = 0;
  let isTimerPlaying = false;
  
  // --- ELEMENTOS DEL DOM ---
  const $playPauseBtn = $('#play-pause');
  const $playIcon = '<svg class="icon"><use xlink:href="#icon-play"></use></svg>';
  const $pauseIcon = '<svg class="icon"><use xlink:href="#icon-pause"></use></svg>';
  const $prevBtn = $('#prev-track');
  const $nextBtn = $('#next-track');
  const $favoriteBtn = $('#toggle-favorite');
  const $trackLink = $('#track-link');
  
  const $cassetteCover = $('#cassette-cover');
  const $trackArtist = $('#track-artist');
  const $trackName = $('#track-name');
  
  const $progressBar = $('#progress-bar');
  const $progressCurrent = $('#progress-current');
  const $currentTime = $('#current-time');
  const $duration = $('#duration');
  
  const $wheelLeft = $('#wheel-left');
  const $wheelRight = $('#wheel-right');

  // --- FUNCIONES ---

  function loadTrack(index) {
    let track = tracks[index];
    audio.src = track.source;
    audio.load();
    
    $trackArtist.text(track.artist);
    $trackName.text(track.name);
    $cassetteCover.css('background-image', `url(${track.cover})`);
    $trackLink.attr('href', track.url);
    
    updateFavoriteIcon(track.favorited);
    resetProgress();
    
    if(isTimerPlaying) {
      audio.play();
    }
  }

  function playTrack() {
    audio.play();
    isTimerPlaying = true;
    $playPauseBtn.html($pauseIcon);
    $wheelLeft.addClass('playing');
    $wheelRight.addClass('playing');
  }

  function pauseTrack() {
    audio.pause();
    isTimerPlaying = false;
    $playPauseBtn.html($playIcon);
    $wheelLeft.removeClass('playing');
    $wheelRight.removeClass('playing');
  }
  
  function nextTrack() {
    currentTrackIndex++;
    if (currentTrackIndex >= tracks.length) {
      currentTrackIndex = 0;
    }
    loadTrack(currentTrackIndex);
  }
  
  function prevTrack() {
    currentTrackIndex--;
    if (currentTrackIndex < 0) {
      currentTrackIndex = tracks.length - 1;
    }
    loadTrack(currentTrackIndex);
  }
  
  function formatTime(secs) {
    let min = Math.floor(secs / 60) || 0;
    let sec = Math.floor(secs - min * 60) || 0;
    return (min < 10 ? '0' : '') + min + ':' + (sec < 10 ? '0' : '') + sec;
  }
  
  function resetProgress() {
    $progressCurrent.width('0%');
    $currentTime.text('00:00');
    $duration.text('00:00');
  }
  
  function updateFavoriteIcon(isFavorited) {
    if (isFavorited) {
      $favoriteBtn.addClass('active');
      $favoriteBtn.html('<svg class="icon"><use xlink:href="#icon-heart"></use></svg>');
    } else {
      $favoriteBtn.removeClass('active');
      $favoriteBtn.html('<svg class="icon"><use xlink:href="#icon-heart-o"></use></svg>');
    }
  }

  // --- EVENTOS ---
  
  $playPauseBtn.on('click', function() {
    if (isTimerPlaying) {
      pauseTrack();
    } else {
      playTrack();
    }
  });
  
  $nextBtn.on('click', nextTrack);
  $prevBtn.on('click', prevTrack);
  
  $favoriteBtn.on('click', function() {
    let track = tracks[currentTrackIndex];
    track.favorited = !track.favorited;
    updateFavoriteIcon(track.favorited);
  });
  
  $(audio).on('loadedmetadata', function() {
    $duration.text(formatTime(audio.duration));
  });
  
  $(audio).on('timeupdate', function() {
    let width = (audio.currentTime / audio.duration) * 100;
    $progressCurrent.width(width + '%');
    $currentTime.text(formatTime(audio.currentTime));
  });
  
  $(audio).on('ended', nextTrack);
  
  $progressBar.on('click', function(e) {
    let maxduration = audio.duration;
    let position = e.pageX - $(this).offset().left;
    let percentage = (100 * position) / $(this).width();
    
    if (percentage > 100) percentage = 100;
    if (percentage < 0) percentage = 0;
    
    audio.currentTime = (maxduration * percentage) / 100;
    playTrack();
  });

  // --- INICIO ---
  loadTrack(currentTrackIndex);

});

