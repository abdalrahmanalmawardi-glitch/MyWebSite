import { BsArrowRightShort, BsGithub, BsInstagram, BsLinkedin, BsWhatsapp } from "react-icons/bs"
import "./style.css"
import { theme } from "./theme"
import { AppBar, Avatar, Box, Button, Card, CardContent, CardMedia, Chip, IconButton, Stack, ThemeProvider, Toolbar, Typography } from "@mui/material"
import { DiCss3, DiGit, DiHtml5, DiJavascript, DiMongodb, DiNodejs, DiReact, } from "react-icons/di"
import { RiNextjsFill, RiTailwindCssFill } from "react-icons/ri"
import { FaFlutter } from "react-icons/fa6"
import { SiExpress, SiMaterialdesign } from "react-icons/si"
import resturantimg from "./assets/img/rpr.png"
import schoolimg from "./assets/img/spr.png"
import cvPdf from "./assets/cv.pdf"

// https://www.linkedin.com/in/almawardidev
// https://www.instagram.com/abdalrahmanalmawardi
// abdalrahmnalmawardi@gmail.com
// https://github.com/abdalrahmanalmawardi-glitch
// https://github.com/abdalrahmanalmawardi-glitch/Restaurant_Project
// https://github.com/abdalrahmanalmawardi-glitch/Schools_Projects

function App() {
  
  
  return (
    <div className="Father" >

      <ThemeProvider theme={theme} >

        <AppBar position="sticky" >
          <Toolbar >
            <Stack direction={"row"} alignItems={"center"}
            justifyContent={"space-between"} width={"100%"} >

              <Typography variant="h4" color="whiter" >
                {"Mawardi"}
              </Typography>

              <Stack direction={"row"} spacing={2} >
                  
                <IconButton color="whiter" href="https://www.instagram.com/abdalrahmanalmawardi">
                  <BsInstagram />
                </IconButton>

                <IconButton color="whiter" href="https://github.com/abdalrahmanalmawardi-glitch">
                  <BsGithub />
                </IconButton>

                <IconButton color="whiter" href="https://www.linkedin.com/in/almawardidev">
                  <BsLinkedin />
                </IconButton>
              </Stack>
            </Stack>

          </Toolbar>
        </AppBar>


        <Stack spacing={5} alignItems={"center"} >

          
          <Stack direction={"row"} flexWrap={"wrap"} alignItems={"center"} 
          justifyContent={"space-evenly"} padding={2} className="at"
          >

            <Box padding={3}>
              <Avatar sx={{height : "10em" , width : "10em" , bgcolor : "#732c3f" ,}}  >
                
                <h2>
                {"Mawardi"}

                </h2>
              </Avatar>
            </Box>

            <Stack spacing={2} padding={3}>
              <Typography variant="body1"  color="khmre">
                {"Hi , I'm Abd AlRahman  AlMawardi 👋"}
              </Typography>
              <h1 className="Spansfather"> 
                <span> 
                  <span> Programmer</span>
                  <span> Developer</span>
                  <span> Coder</span>
                  <span> Innovator</span>
                  <span> Designer</span>
                </span>
              </h1>

              <Typography color="khmre" >
                {"Expanding skills and discovering new ways to innovate ."}
              </Typography>

              <Button variant="outlined" size="large" color="primary" component="a" href={cvPdf} download>
                <Typography variant="h5" fontWeight={"900"}>
                  {"Download CV"}
                </Typography>
              </Button>

              <Stack alignSelf={"center"} direction={"row"} spacing={2} >
                    
                  <IconButton color="red" href="https://www.instagram.com/abdalrahmanalmawardi">
                    <BsInstagram />
                  </IconButton>

                  <IconButton color="red" href="https://github.com/abdalrahmanalmawardi-glitch">
                    <BsGithub />
                  </IconButton>

                  <IconButton color="red" href="https://www.linkedin.com/in/almawardidev">
                    <BsLinkedin />
                  </IconButton>
                  <IconButton color="red" href="https://wa.me/qr/2257TF2RW3K4I1">
                    <BsWhatsapp />
                  </IconButton>
                </Stack>

            </Stack>

          </Stack>

          <Stack padding={2} spacing={2} alignItems={"center"} className="at" >
            
            <Typography color="primary" fontSize={30} fontWeight={"1000"} style={{textDecoration : "solid underline"}}>
              {"About me"}
            </Typography>

            <Typography color="black"  padding={1} sx={{ fontSize : "large"}}>
              {`
              I'm Abd Al Rahman Al Mawardi a MERN Stack developer passionate about building modern web applications. 
              I specialize in React for front-end development, Node.js & Express for back-end APIs, 
              and MongoDB for database management. I enjoy solving problems, writing clean code, 
              and turning ideas into scalable solutions. When I'm not coding, you’ll find me 
              exploring new tech trends or playing chess.
              `}
            </Typography>

            <Typography alignSelf={"start"} color="primary" variant="h5" fontWeight={"bold"} >
              {"Skills & Technologies"}
            </Typography>

            <Stack direction={"row"} flexWrap={"wrap"} gap={2}>

              <Chip icon={<DiHtml5 size={30} />} color="primary" label="Html5" size="medium" sx={{fontSize : "large" , padding : "5px" , height : "40px"}}  />
              <Chip icon={<DiCss3 size={30} />} color="primary" label="CSS3" size="medium" sx={{fontSize : "large" , padding : "5px" , height : "40px"}}  />
              <Chip icon={<DiJavascript size={30} />} color="primary" label="JavaScript" size="medium" sx={{fontSize : "large" , padding : "5px" , height : "40px"}}  />
              <Chip icon={<DiReact size={30} />} color="primary" label="ReactJS" size="medium" sx={{fontSize : "large" , padding : "5px" , height : "40px"}}  />
              <Chip icon={<RiNextjsFill size={30} />} color="primary" label="NextJS" size="medium" sx={{fontSize : "large" , padding : "5px" , height : "40px"}}  />
              <Chip icon={<RiTailwindCssFill size={30} />} color="primary" label="TailwindCss" size="medium" sx={{fontSize : "large" , padding : "5px" , height : "40px"}}  />
              <Chip icon={<SiMaterialdesign size={30} />} color="primary" label="Material UI" size="medium" sx={{fontSize : "large" , padding : "5px" , height : "40px"}}  />
              <Chip icon={<FaFlutter size={30} />} color="primary" label="Flutter" size="medium" sx={{fontSize : "large" , padding : "5px" , height : "40px"}}  />
              <Chip icon={<DiMongodb size={30} />} color="primary" label="MongoDB" size="medium" sx={{fontSize : "large" , padding : "5px" , height : "40px"}}  />
              <Chip icon={<DiNodejs size={30} />} color="primary" label="NodeJS" size="medium" sx={{fontSize : "large" , padding : "5px" , height : "40px"}}  />
              <Chip icon={<SiExpress size={30} />} color="primary" label="ExpressJS" size="medium" sx={{fontSize : "large" , padding : "5px" , height : "40px"}}  />
              <Chip icon={<DiGit size={30} />} color="primary" label="Git" size="medium" sx={{fontSize : "large" , padding : "5px" , height : "40px"}}  />
              <Chip icon={<BsGithub size={30} />} color="primary" label="Github" size="medium" sx={{fontSize : "large" , padding : "5px" , height : "40px"}}  />
                

              

            </Stack>


          </Stack>

          <Stack padding={2} spacing={2} alignItems={"center"} className="at" >
                
                <Typography color="primary" fontSize={30} fontWeight={"1000"} style={{textDecoration : "solid underline"}}>
                  {"Projects"}
                </Typography>
 
                <Stack direction={"row"} flexWrap={"wrap"} gap={3} alignItems={"center"}
                justifyContent={"center"} >

                  <Card component={"div"} sx={{  bgcolor : "#c57c8a22" , padding : "10px" ,   minWidth : "250px" , maxWidth : "400px" ,}} >

                      <CardMedia 
                      image={schoolimg}
                      sx={{height : "200px",}}
                      title="Schools Project"
                      />

                      <CardContent >
                        <Stack gap={2} justifyContent={"space-between"} height={"250px"}  >

                          <Typography variant="h6" fontWeight={"bold"} color="black" >
                            {"Schools Project"}
                          </Typography>
                          <Typography variant="body1" className="card-truncate">
                            {"A national Syrian schools directory platform (officially submitted to the Ministry of Education), enabling advanced search, school owner dashboards, and full admin control panel for the ministry."}
                          </Typography>
                          <Button variant="contained" color="primary" href="https://github.com/abdalrahmanalmawardi-glitch/Schools_Project">
                            {"View on GitHub"}
                          </Button>
                        </Stack>
                      </CardContent>

                  </Card>
                  <Card component={"div"} sx={{  bgcolor : "#c57c8a22" , padding : "10px" ,   minWidth : "250px" , maxWidth : "400px" ,}} >

                      <CardMedia 
                      image={resturantimg}
                      sx={{height : "200px",}}
                      title="Restaurant Project"
                      />

                      <CardContent >
                        <Stack gap={2} justifyContent={"space-between"} height={"250px"}>

                          <Typography variant="h6" fontWeight={"bold"} color="black" >
                            {"Restaurant Project"}
                          </Typography>
                          <Typography variant="body1" className="card-truncate">
                            {"A full-stack restaurant management application built with the MERN stack. Features include menu management, online ordering, reservation system, and admin dashboard for order tracking."}
                          </Typography>
                          <Button variant="contained" color="primary" href="https://github.com/abdalrahmanalmawardi-glitch/Restaurant_Project">
                            {"View on GitHub"}
                          </Button>
                        </Stack>
                      </CardContent>

                  </Card>

                  <Button href="https://github.com/abdalrahmanalmawardi-glitch" endIcon={<BsArrowRightShort />} sx={{height : "50px"}} variant="contained" color="primary" >
                    {"Show All"}
                  </Button>

                </Stack> 

          </Stack>

          <Typography textAlign={"center"} padding={2} variant="body1" color="gray" >
            {"© 2026 Abd AlRahman AlMawardi. All rights reserved."}
          </Typography>

        </Stack>

      </ThemeProvider>
    </div>
  )
}

export default App