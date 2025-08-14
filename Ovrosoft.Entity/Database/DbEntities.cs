using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Ovrosoft.Entity.Models;

namespace Ovrosoft.Entity.Database
{
    public class DbEntities : DbContext
    {
        private readonly IConfiguration _configuration;

        public DbEntities(IConfiguration configuration)
        {
            _configuration = configuration;
        }

        protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
        {
            optionsBuilder.UseSqlServer(_configuration.GetConnectionString("Ovrosoft"));
        }

        protected override void OnModelCreating(ModelBuilder builder)
        {
        }

        public override Task<int> SaveChangesAsync(bool acceptAllChangesOnSuccess, CancellationToken cancellationToken = new())
        {
            return base.SaveChangesAsync(acceptAllChangesOnSuccess, cancellationToken);
        }


        public DbSet<Menu> Menus { get; set; }
    }
}