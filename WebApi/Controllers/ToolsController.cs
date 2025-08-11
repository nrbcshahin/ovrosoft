using AppEntity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace WebApi.Controllers
{
    [ApiController]
    [Route("api/tools")]
    public class ToolsController : ControllerBase
    {
        private readonly DbEntities _entities;

        public ToolsController(DbEntities entities)
        {
            _entities = entities;
        }

        [HttpPost]
        [Route("tools-list")]
        public async Task<IActionResult> ToolsList([FromBody] MenuParams param)
        {
            var parentId = await _entities.Menus
                    .Where(x => x.Url == param.Url)
                    .AsNoTracking()
                    .Select(x => x.MenuId)
                    .FirstOrDefaultAsync();


            

            return Ok(new
            {
                Success = true,
            });
        }
    }
}
