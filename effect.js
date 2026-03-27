$(window).load(function(){
	$('.loading').fadeOut('fast');
	initScratchOff();
});

function initScratchOff() {
    const canvas = document.getElementById('scratch-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    // Set canvas size
    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        drawInitialWeb();
    }
    
    function drawInitialWeb() {
        // Fill background with a dark, web-like texture
        ctx.fillStyle = '#05051a';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Draw some procedural spidey webs as the 'obstruction'
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
        ctx.lineWidth = 1;
        
        for (let i = 0; i < 150; i++) {
            ctx.beginPath();
            let x = Math.random() * canvas.width;
            let y = Math.random() * canvas.height;
            ctx.moveTo(x, y);
            ctx.lineTo(x + (Math.random() - 0.5) * 400, y + (Math.random() - 0.5) * 400);
            ctx.stroke();
        }
        
        // Add text instructions
        ctx.fillStyle = "#E23636";
        ctx.font = "bold 30px Signika";
        ctx.textAlign = "center";
        ctx.shadowBlur = 10;
        ctx.shadowColor = "#FFF";
        ctx.fillText("SCRATCH TO CLEAR THE WEBS!", canvas.width / 2, canvas.height / 2);
        ctx.shadowBlur = 0;
    }

    resize();
    window.addEventListener('resize', resize);

    let isDrawing = false;

    function erase(x, y) {
        ctx.globalCompositeOperation = 'destination-out';
        ctx.beginPath();
        ctx.arc(x, y, 60, 0, Math.PI * 2);
        ctx.fill();
        checkCompletion();
    }

    let completionChecked = false;
    function checkCompletion() {
        if (completionChecked) return;
        
        // Optimization: sample pixels to check coverage
        let imageData = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
        let count = 0;
        let sampleRate = 40;
        for (let i = 3; i < imageData.length; i += sampleRate) { 
            if (imageData[i] === 0) count++;
        }
        
        let ratio = count / (imageData.length / sampleRate);
        if (ratio > 0.35) { // 35% cleared
            completionChecked = true;
            finishScratch();
        }
    }

    function finishScratch() {
        $(canvas).fadeOut(1000, function() {
            $(this).remove();
            revealSite();
        });
    }

    function revealSite() {
        $('.container').fadeIn('slow').css('opacity', 1);
        // Trigger initial Spidey effects
        if (typeof spawnWebStrands === "function") spawnWebStrands();
        if (typeof highlightNextButton === "function") highlightNextButton('#turn_on');
        if (typeof spawnFlutterPhotos === "function") spawnFlutterPhotos();
    }

    canvas.addEventListener('mousedown', () => isDrawing = true);
    canvas.addEventListener('mouseup', () => isDrawing = false);
    canvas.addEventListener('mousemove', (e) => {
        if (isDrawing) erase(e.clientX, e.clientY);
    });

    canvas.addEventListener('touchstart', (e) => {
        isDrawing = true;
        e.preventDefault();
    });
    canvas.addEventListener('touchend', () => isDrawing = false);
    canvas.addEventListener('touchmove', (e) => {
        if (isDrawing) {
            let t = e.touches[0];
            erase(t.clientX, t.clientY);
        }
        e.preventDefault();
    });
}
$('document').ready(function(){
		var vw;

		function spawnWebs() {
			var createWeb = function(posCSS) {
				var webSVG = '<svg viewBox="0 0 100 100" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg"><path d="M0 0 L100 15 M0 0 L100 40 M0 0 L100 70 M0 0 L100 100 M0 0 L70 100 M0 0 L40 100 M0 0 L15 100" stroke="rgba(255,255,255,0.4)" stroke-width="0.5"/><path d="M15 2 Q20 15 2 15 M35 5 Q40 35 5 35 M55 8 Q65 55 8 55 M75 11 Q85 75 11 75 M100 15 Q110 100 15 100" stroke="rgba(255,255,255,0.4)" stroke-width="0.5" fill="none"/></svg>';
				var web = $('<div class="spider-web"></div>').html(webSVG);
				web.css({
					width: '75vw',
					height: '75vh',
				});
				web.css(posCSS);
				$('body').append(web);
				
				web.on('mouseover', function() {
					$(this).addClass('cleared');
					var self = this;
					setTimeout(function() { $(self).remove(); }, 500);
				});
			};
			
			createWeb({top: 0, left: 0});
			createWeb({top: 0, right: 0, transform: 'scaleX(-1)'});
			createWeb({bottom: 0, left: 0, transform: 'scaleY(-1)'});
			createWeb({bottom: 0, right: 0, transform: 'scale(-1, -1)'});
		}

		function spawnFlutterPhotos() {
			var photos = ['img/photo1.jpg', 'img/photo2.jpg', 'img/photo3.jpg', 'img/photo4.jpg'];
			for (var i = 0; i < photos.length; i++) {
				var img = $('<img class="flutter-photo">').attr('src', photos[i]);
				var initialX = Math.random() * ($(window).width() - 150);
				var initialY = Math.random() * ($(window).height() - 150);
				img.css({
					left: initialX + 'px',
					top: initialY + 'px',
					animation: 'flutter ' + (6 + Math.random() * 4) + 's ease-in-out infinite alternate',
                    animationDelay: (Math.random() * 5) + 's'
				});
				$('body').append(img);
                
                // Add a simple drift logic to make them slowly move across the screen
                (function(el) {
                    function drift() {
                        var randX = Math.random() * ($(window).width() - 150);
                        var randY = Math.random() * ($(window).height() - 150);
                        el.animate({
                            left: randX + 'px',
                            top: randY + 'px'
                        }, 15000 + Math.random() * 10000, 'linear', drift);
                    }
                    drift();
                })(img);
			}
		}

		function spawnWebStrands() {
            var strandCount = 80;
            for (var i = 0; i < strandCount; i++) {
                var strand = $('<div class="web-strand"></div>');
                var startX = Math.random() * $(window).width();
                var startY = Math.random() * $(window).height();
                var angle = Math.random() * 360;
                var length = Math.random() * 600 + 400;
                
                strand.css({
                    left: startX + 'px',
                    top: startY + 'px',
                    width: length + 'px',
                    transform: 'rotate(' + angle + 'deg)',
                    opacity: 0.1 + Math.random() * 0.4
                });
                
                // Add tiny silk knots along the strand
                var knotCount = Math.floor(Math.random() * 3) + 1;
                for (var j = 0; j < knotCount; j++) {
                    var knot = $('<div class="silk-knot"></div>');
                    knot.css({
                        left: Math.random() * length + 'px',
                        top: '-2px'
                    });
                    strand.append(knot);
                }

                $('body').append(strand);
                
                strand.on('mouseover', function() {
                    $(this).addClass('cleared');
                    var self = this;
                    setTimeout(function() { $(self).remove(); }, 500);
                });
            }
        }

        function highlightNextButton(id) {
            $('.btn-primary').removeClass('btn-pulse');
            $(id).addClass('btn-pulse').show();
        }

		// spawnWebStrands();
        // highlightNextButton('#turn_on');
        // spawnFlutterPhotos();
		$(window).resize(function(){
			 vw = $(window).width()/2;
			$('#b1,#b2,#b3,#b4,#b5,#b6,#b7').stop();
			$('#b11').animate({top:240, left: vw-350},500);
			$('#b22').animate({top:240, left: vw-250},500);
			$('#b33').animate({top:240, left: vw-150},500);
			$('#b44').animate({top:240, left: vw-50},500);
			$('#b55').animate({top:240, left: vw+50},500);
			$('#b66').animate({top:240, left: vw+150},500);
			$('#b77').animate({top:240, left: vw+250},500);
		});

	$('#turn_on').click(function(){
		$('#bulb_yellow').addClass('bulb-glow-yellow');
		$('#bulb_red').addClass('bulb-glow-red');
		$('#bulb_blue').addClass('bulb-glow-blue');
		$('#bulb_green').addClass('bulb-glow-green');
		$('#bulb_pink').addClass('bulb-glow-pink');
		$('#bulb_orange').addClass('bulb-glow-orange');
		$('body').addClass('peach');
		$(this).fadeOut('slow').delay(5000).promise().done(function(){
			highlightNextButton('#play');
		});
	});
	$('#play').click(function(){
		var audio = $('.song')[0];
        audio.play();
        $('#bulb_yellow').addClass('bulb-glow-yellow-after');
		$('#bulb_red').addClass('bulb-glow-red-after');
		$('#bulb_blue').addClass('bulb-glow-blue-after');
		$('#bulb_green').addClass('bulb-glow-green-after');
		$('#bulb_pink').addClass('bulb-glow-pink-after');
		$('#bulb_orange').addClass('bulb-glow-orange-after');
		$('body').css('backgroud-color','#FFF');
		$('body').addClass('peach-after');
		$(this).fadeOut('slow').delay(6000).promise().done(function(){
			highlightNextButton('#bannar_coming');
		});
	});

	$('#bannar_coming').click(function(){
		$('.bannar').addClass('bannar-come');
		$(this).fadeOut('slow').delay(6000).promise().done(function(){
			highlightNextButton('#balloons_flying');
		});
	});

	function loopOne() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b1').animate({left:randleft,bottom:randtop},10000,function(){
			loopOne();
		});
	}
	function loopTwo() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b2').animate({left:randleft,bottom:randtop},10000,function(){
			loopTwo();
		});
	}
	function loopThree() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b3').animate({left:randleft,bottom:randtop},10000,function(){
			loopThree();
		});
	}
	function loopFour() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b4').animate({left:randleft,bottom:randtop},10000,function(){
			loopFour();
		});
	}
	function loopFive() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b5').animate({left:randleft,bottom:randtop},10000,function(){
			loopFive();
		});
	}

	function loopSix() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b6').animate({left:randleft,bottom:randtop},10000,function(){
			loopSix();
		});
	}
	function loopSeven() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b7').animate({left:randleft,bottom:randtop},10000,function(){
			loopSeven();
		});
	}

	$('#balloons_flying').click(function(){
		$('.balloon-border').animate({top:-500},8000);
		$('#b1,#b4,#b5,#b7').addClass('balloons-rotate-behaviour-one');
		$('#b2,#b3,#b6').addClass('balloons-rotate-behaviour-two');
		loopOne();
		loopTwo();
		loopThree();
		loopFour();
		loopFive();
		loopSix();
		loopSeven();
		
		$(this).fadeOut('slow').delay(5000).promise().done(function(){
			highlightNextButton('#cake_fadein');
		});
	});	

	$('#cake_fadein').click(function(){
		$('.cake').fadeIn('slow');
		$(this).fadeOut('slow').delay(3000).promise().done(function(){
			highlightNextButton('#light_candle');
		});
	});

	$('#light_candle').click(function(){
		$('.fuego').fadeIn('slow');
		$(this).fadeOut('slow').promise().done(function(){
			highlightNextButton('#wish_message');
		});
	});

		
	$('#wish_message').click(function(){
		 vw = $(window).width()/2;

		$('#b1,#b2,#b3,#b4,#b5,#b6,#b7').stop();
		$('#b1').attr('id','b11');
		$('#b2').attr('id','b22')
		$('#b3').attr('id','b33')
		$('#b4').attr('id','b44')
		$('#b5').attr('id','b55')
		$('#b6').attr('id','b66')
		$('#b7').attr('id','b77')
		$('#b11').animate({top:240, left: vw-350},500);
		$('#b22').animate({top:240, left: vw-250},500);
		$('#b33').animate({top:240, left: vw-150},500);
		$('#b44').animate({top:240, left: vw-50},500);
		$('#b55').animate({top:240, left: vw+50},500);
		$('#b66').animate({top:240, left: vw+150},500);
		$('#b77').animate({top:240, left: vw+250},500);
		$('.balloons').css('opacity','0.9');
		$('.balloons h2').fadeIn(3000);
		$(this).fadeOut('slow').delay(3000).promise().done(function(){
			highlightNextButton('#story');
		});
	});
	
	$('#story').click(function(){
		$(this).fadeOut('slow');
		$('.cake').fadeOut('fast').promise().done(function(){
			$('.message').fadeIn('slow');
		});
		
		var msgs = $('.msg-item');
		var total = msgs.length;

		function msgLoop(i) {
			msgs.eq(i).fadeIn('slow').delay(1500).promise().done(function(){
				if (i === total - 1) {
					msgs.eq(i).delay(2000).fadeOut('slow').promise().done(function () {
						$('.cake').fadeIn('fast');
					});
				} else {
					msgs.eq(i).fadeOut('slow').delay(800).promise().done(function(){
						msgLoop(i+1);
					});
				}
			});
		}
		
		msgLoop(0);
		
	});
});




//alert('hello');